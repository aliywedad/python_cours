/* Séance 12 · Nettoyer les données — Français */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's11',
    intro: 'Les vraies données ne sont **jamais** propres. Les analystes disent souvent qu’ils passent la plus grande partie de leur temps à nettoyer. Aujourd’hui, vous recevez un fichier sale exprès et vous le rendez utilisable, étape par étape.',
    goals: ['**diagnostiquer** un tableau : types, valeurs manquantes, doublons, orthographes', 'gérer les **valeurs manquantes** (`isna`, `dropna`, `fillna`)', 'corriger les **types** (`to_numeric`) et nettoyer le **texte** avec `.str`', 'supprimer les **doublons** et les valeurs impossibles', 'travailler avec des **dates**'],
    parts: [
      {title: 'D’abord, le diagnostic', steps: [
        {title: 'Pourquoi le nettoyage compte', blocks: [
          text('Un calcul sur des données sales donne une **réponse fausse qui a l’air juste**. Quelques exemples :',
            '- la même ville écrite `Rosso`, `ROSSO` et ` rosso` : `value_counts` montre trois villes au lieu d’une ;', '- une note tapée `12,5` (virgule) : toute la colonne devient du texte, et la moyenne est impossible ;',
            '- une ligne copiée deux fois : cet élève compte double ;', '- une note de 25 sur 20 : la moyenne monte.',
            'Nettoyer, c’est **trouver** ces problèmes, les **corriger**, et **noter** ce qu’on a changé.')
        ]},
        {title: 'Le fichier sale', blocks: [
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            raw.head(10)`, {title: 'students_dirty.csv'}),
          note('owl', 'Regardez attentivement les premières lignes. Combien de **problèmes différents** voyez-vous ? Notez-les avant de continuer.')
        ]},
        {title: 'La liste de contrôle', blocks: [
          text('Cinq vérifications trouvent presque tous les problèmes :',
            '1. `shape` : combien de lignes et de colonnes ?', '2. `dtypes` (ou `info()`) : chaque colonne a-t-elle le bon type ?', '3. `isna().sum()` : combien de valeurs manquantes par colonne ?',
            '4. `duplicated().sum()` : combien de lignes sont des copies exactes ?', '5. `unique()` sur les colonnes de texte : les catégories sont-elles écrites de la même façon ?'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(raw.shape)
            print()
            print(raw.dtypes)
            print()
            print("Valeurs manquantes par colonne :")
            print(raw.isna().sum())
            print()
            print("Lignes en double :", raw.duplicated().sum())`),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(raw["city"].unique())
            print(raw["gender"].unique())
            print(raw["age"].unique())`)
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Pourquoi la colonne `age` est-elle de type `object` (texte) et pas un nombre ?', options: [
            {t: 'Parce que les âges sont du texte', why: 'Les âges sont des nombres… sauf si une valeur ne l’est pas.'},
            {t: 'Parce qu’une valeur vaut "17 ans"', ok: true, why: 'Une seule valeur non numérique suffit : pandas range **toute la colonne** en texte. Pareil pour `french` avec `"12,5"`.'},
            {t: 'À cause de la valeur manquante', why: 'Une valeur manquante seule donne une colonne float (NaN est un float).'}
          ]}),
          quiz({q: 'Quelle vérification montre que `Rosso` est écrit de plusieurs façons ?', options: [
            {t: '`raw.shape`', why: 'Seulement la taille.'}, {t: '`raw["city"].unique()`', ok: true, why: 'Elle liste chaque orthographe différente.'}, {t: '`raw.isna().sum()`', why: 'Seulement les valeurs manquantes.'}]}),
          quiz({q: '`raw.duplicated().sum()` donne 2. Qu’est-ce que cela signifie ?', options: [
            {t: '2 lignes sont des copies exactes d’une ligne précédente', ok: true, why: 'Chaque valeur est identique à une ligne précédente.'}, {t: '2 colonnes ont le même nom', why: '`duplicated` regarde les lignes.'}, {t: '2 valeurs manquent', why: 'C’est `isna`.'}]})
        ]}
      ]},

      {title: 'Les valeurs manquantes', steps: [
        {title: 'NaN : Not a Number', blocks: [
          text('pandas marque une valeur manquante par `NaN` (« Not a Number »). Une case vide dans un CSV devient `NaN` à la lecture.',
            'La plupart des calculs **ignorent** les valeurs manquantes sans rien dire : la moyenne est calculée sur les valeurs présentes. Pratique, mais dangereux si beaucoup de valeurs manquent.'),
          code(py`
            import pandas as pd
            import numpy as np
            s = pd.Series([10, np.nan, 20])
            print(s)
            print("moyenne :", s.mean())
            print("présentes :", s.count(), "sur", len(s))`)
        ]},
        {title: 'Trouver les valeurs manquantes', blocks: [
          text('`isna()` donne True là où une valeur manque. Avec `.sum()` on les compte ; dans `df[…]` on voit les lignes concernées.'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(raw["math"].isna().sum(), "notes de maths manquantes")
            raw[raw["math"].isna()]`)
        ]},
        {title: 'Supprimer ou remplir ?', blocks: [
          text('Deux options :', '- **supprimer** les lignes : `dropna()` (toutes les colonnes) ou `dropna(subset=["math"])` (seulement là où math manque) ;', '- **remplir** les trous : `fillna(valeur)`, par exemple avec la médiane.'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(len(raw), "lignes")
            print(len(raw.dropna()), "lignes sans aucune valeur manquante")
            print(len(raw.dropna(subset=["math"])), "lignes avec une note de maths")`),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            filled = raw.copy()
            filled["math"] = filled["math"].fillna(filled["math"].median())
            print(filled["math"].isna().sum(), "manquantes maintenant")`, {title: 'Remplir avec la médiane', note: '`.copy()` laisse le tableau brut intact : gardez toujours les données d’origine.'}),
          text('Il n’y a pas de règle parfaite : cela dépend de **pourquoi** la valeur manque. Quel que soit votre choix, **notez-le** dans votre rapport.'),
          note('bug', '`fillna(0)` est souvent faux. Une note manquante n’est pas un zéro, un prix manquant n’est pas gratuit.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            import numpy as np
            s = pd.Series([10, np.nan, 20])
            print(s.mean())`,
            options: [{t: '15.0', ok: true, why: 'pandas ignore NaN : (10 + 20) / 2.'}, {t: '10.0', why: 'Ce serait compter NaN comme 0 : (10 + 0 + 20) / 3.'}, {t: 'nan', why: 'pandas ignore les valeurs manquantes par défaut.'}]}),
          quiz({q: 'Un élève n’a pas de note de maths parce qu’il était **absent**. Que faire pour la moyenne de la classe ?', options: [
            {t: 'Remplir avec 0', why: 'Cela fait croire qu’il a passé l’examen et eu 0.'},
            {t: 'Remplir avec la moyenne', why: 'Cela invente une note, et cache que l’élève était absent.'},
            {t: 'La laisser manquante (ou retirer la ligne pour ce calcul), et le dire', ok: true, why: 'Cela dépend de la raison de l’absence de valeur ; notez votre choix.'}
          ]}),
          predict({code: py`
            import pandas as pd
            import numpy as np
            df = pd.DataFrame({"a": [1, np.nan, 3], "b": [4, 5, np.nan]})
            print(len(df.dropna()))`,
            options: [{t: '1', ok: true, why: 'Seule la première ligne n’a aucune valeur manquante.'}, {t: '2', why: 'Les lignes 2 et 3 ont chacune un NaN.'}, {t: '3', why: '`dropna` retire les lignes qui ont un NaN.'}]})
        ]}
      ]},

      {title: 'Types, texte, doublons', steps: [
        {title: 'Réparer les colonnes de nombres', blocks: [
          text('Une colonne de nombres rangée en texte doit être **convertie**. Deux étapes :', '1. corriger le texte avec `.str.replace` (virgule → point, retirer un mot) ;', '2. convertir avec `pd.to_numeric`. Avec `errors="coerce"`, ce qui ne peut toujours pas devenir un nombre devient `NaN` au lieu de planter.'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            df = raw.copy()

            df["french"] = pd.to_numeric(df["french"].str.replace(",", "."))
            df["age"] = pd.to_numeric(df["age"].str.replace(" ans", ""), errors="coerce")

            print(df.dtypes[["french", "age"]])
            print(df["french"].mean().round(2))`),
          note('ele', '`pd.to_numeric(col, errors="coerce")` : la manière sûre de transformer une colonne de texte en nombres.')
        ]},
        {title: 'Nettoyer le texte avec .str', blocks: [
          text('Une colonne de texte a un accesseur `.str` : chaque méthode de chaîne de la séance 3, appliquée à **toute la colonne** d’un coup : `.str.strip()`, `.str.lower()`, `.str.upper()`, `.str.title()`, `.str.replace()`, `.str.contains()`…'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            df = raw.copy()
            print("avant :", df["city"].nunique(), "villes")
            df["city"] = df["city"].str.strip().str.title()
            df["gender"] = df["gender"].str.upper()
            print("après :", df["city"].nunique(), "villes")
            print(df["city"].value_counts())`)
        ]},
        {title: 'Les doublons', blocks: [
          text('`duplicated()` marque les lignes qui sont des copies exactes d’une ligne précédente ; `drop_duplicates()` les retire. Avec `subset=["student_id"]`, on peut regarder une seule colonne (un identifiant doit être unique).'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print("doublons :", raw.duplicated().sum())
            df = raw.drop_duplicates()
            print(len(raw), "→", len(df), "lignes")
            print(df["student_id"].duplicated().sum(), "identifiants répétés restants")`)
        ]},
        {title: 'Les valeurs impossibles', blocks: [
          text('Certaines valeurs ont le bon type mais sont **impossibles** : une note au-dessus de 20, un âge négatif, une date dans le futur. Ce sont en général des erreurs de saisie. Ne les gardez pas, ne les devinez pas : marquez-les comme manquantes.'),
          code(py`
            import pandas as pd
            raw = pd.read_csv("students_dirty.csv")
            print(raw[raw["math"] > 20][["name", "math"]])
            df = raw.copy()
            df.loc[df["math"] > 20, "math"] = float("nan")
            print("max maintenant :", df["math"].max())`, {note: '`df.loc[condition, "colonne"] = valeur` change seulement les cases où la condition est vraie.'})
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          predict({code: py`
            import pandas as pd
            s = pd.Series([" rosso", "ROSSO ", "Rosso"])
            print(s.str.strip().str.title().nunique())`,
            options: [{t: '3', why: 'Après le nettoyage, sont-elles encore différentes ?'}, {t: '1', ok: true, why: 'Les trois deviennent « Rosso ».'}]}),
          predict({code: py`
            import pandas as pd
            s = pd.Series(["12", "13,5", "abs"])
            print(pd.to_numeric(s.str.replace(",", "."), errors="coerce").isna().sum())`,
            options: [{t: '1', ok: true, why: '« 12 » et « 13.5 » se convertissent ; « abs » devient NaN.'}, {t: '0', why: '« abs » ne peut pas être un nombre.'}, {t: 'ValueError', why: '`errors="coerce"` empêche l’erreur.'}]}),
          quiz({q: 'Que faire d’une note de 25 / 20 ?', options: [
            {t: 'La garder', why: 'Elle est impossible : elle ferait monter la moyenne.'}, {t: 'La remplacer par 20', why: 'C’est une supposition.'}, {t: 'La marquer comme manquante (NaN), et le noter', ok: true, why: 'C’est une erreur de saisie ; on ne peut pas connaître la vraie valeur.'}]})
        ]}
      ]},

      {title: 'Les dates', steps: [
        {title: 'Du texte qui devrait être une date', blocks: [
          text('Dans un CSV, une date comme `2026-01-03` est lue comme du **texte**. On ne peut pas calculer avec (écart en jours, mois…). `pd.to_datetime` la convertit en vraie date ; `parse_dates=[…]` le fait pendant la lecture.',
            'Ensuite, l’accesseur `.dt` (comme `.str` pour le texte) donne les parties de la date : `.dt.year`, `.dt.month`, `.dt.day`, `.dt.day_name()`…'),
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv")
            print(sales["date"].dtype)
            sales["date"] = pd.to_datetime(sales["date"])
            print(sales["date"].dtype)
            sales["month"] = sales["date"].dt.month
            sales["weekday"] = sales["date"].dt.day_name()
            sales.head()`, {note: '`day_name()` donne les jours en anglais (Monday, Tuesday…).'})
        ]},
        {title: 'Calculer avec des dates', blocks: [
          code(py`
            import pandas as pd
            sales = pd.read_csv("sales.csv", parse_dates=["date"])
            print(sales["date"].min(), "→", sales["date"].max())
            print((sales["date"].max() - sales["date"].min()).days, "jours")
            print(sales["date"].dt.month.value_counts().sort_index())`, {title: 'Commandes par mois'}),
          text('La différence entre deux dates est une durée ; `.days` la donne en jours. `value_counts().sort_index()` compte par mois et met les mois dans l’ordre.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Après `pd.read_csv("sales.csv")` sans `parse_dates`, la colonne `date` est…', options: [
            {t: 'du texte', ok: true, why: 'Un CSV, c’est du texte : les dates restent du texte tant qu’on ne les convertit pas.'}, {t: 'une date', why: 'Seulement avec `parse_dates` ou `pd.to_datetime`.'}, {t: 'un nombre', why: '`2026-01-03` n’est pas un nombre.'}]}),
          predict({code: py`
            import pandas as pd
            d = pd.to_datetime(pd.Series(["2026-03-15"]))
            print(d.dt.month[0])`,
            options: [{t: '3', ok: true, why: 'Mars est le mois 3.'}, {t: '15', why: 'C’est le jour.'}, {t: '2026', why: 'C’est l’année.'}]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          exercise({title: 'Compter les problèmes', level: 1,
            task: ['Pour `students_dirty.csv`, rangez dans :', '- `n_missing` : le nombre **total** de valeurs manquantes dans tout le tableau', '- `n_dup` : le nombre de lignes en double'],
            starter: 'import pandas as pd\nraw = pd.read_csv("students_dirty.csv")\n',
            check: py`
              check(n_missing == 4, "n_missing vaut 4")
              check(n_dup == 2, "n_dup vaut 2")`,
            hint: '`raw.isna().sum().sum()` : la première somme compte par colonne, la seconde additionne les colonnes.',
            solution: py`
              import pandas as pd
              raw = pd.read_csv("students_dirty.csv")
              n_missing = raw.isna().sum().sum()
              n_dup = raw.duplicated().sum()
              print(n_missing, n_dup)`}),
          exercise({title: 'Nettoyer les villes', level: 2,
            task: ['Nettoyez la colonne `city` de `df` pour qu’il n’y ait plus que **5** villes différentes, correctement écrites (`Nouakchott`, `Rosso`…).'],
            starter: 'import pandas as pd\ndf = pd.read_csv("students_dirty.csv")\n',
            check: py`
              check(df["city"].nunique() == 5, "Seulement 5 villes différentes")
              check(set(df["city"]) <= {"Nouakchott", "Nouadhibou", "Rosso", "Kiffa", "Kaédi", "Atar"}, "Les noms sont écrits comme 'Nouakchott'")`,
            hint: '`df["city"] = df["city"].str.strip().str.title()`',
            solution: py`
              import pandas as pd
              df = pd.read_csv("students_dirty.csv")
              df["city"] = df["city"].str.strip().str.title()
              print(df["city"].value_counts())`}),
          exercise({title: 'Le nettoyage complet', level: 3,
            task: ['Écrivez tout le nettoyage de `students_dirty.csv` dans un tableau `clean` :', '1. supprimer les lignes en double', '2. nettoyer `city` (espaces, majuscules) et `gender` (majuscules)', '3. convertir `age` et `french` en nombres', '4. mettre les notes impossibles (> 20) en manquantes', 'Ne supprimez **pas** les lignes avec des valeurs manquantes.'],
            starter: 'import pandas as pd\nraw = pd.read_csv("students_dirty.csv")\nclean = raw.copy()\n',
            check: py`
              import pandas as pd
              check(len(clean) == 24, "24 lignes (doublons supprimés, rien d'autre)")
              check(clean["city"].nunique() == 5, "5 villes propres")
              check(set(clean["gender"]) == {"F", "M"}, "gender vaut seulement F ou M")
              check(pd.api.types.is_numeric_dtype(clean["age"]) and pd.api.types.is_numeric_dtype(clean["french"]), "age et french sont des nombres")
              check((clean[["math", "physics", "french", "english"]].max() <= 20).all(), "Aucune note au-dessus de 20")
              check(12.5 in list(clean["french"]), "12,5 est devenu 12.5")`,
            hint: ['- `clean = clean.drop_duplicates()`', '- `.str.strip().str.title()` et `.str.upper()`', '- `pd.to_numeric(clean["age"].str.replace(" ans", ""), errors="coerce")`', '- `clean.loc[clean["math"] > 20, "math"] = float("nan")`'],
            solution: py`
              import pandas as pd
              raw = pd.read_csv("students_dirty.csv")
              clean = raw.copy()
              clean = clean.drop_duplicates()
              clean["city"] = clean["city"].str.strip().str.title()
              clean["gender"] = clean["gender"].str.upper()
              clean["age"] = pd.to_numeric(clean["age"].str.replace(" ans", ""), errors="coerce")
              clean["french"] = pd.to_numeric(clean["french"].str.replace(",", "."), errors="coerce")
              for col in ["math", "physics", "french", "english"]:
                  clean.loc[clean[col] > 20, col] = float("nan")
              clean.info()`}),
          exercise({title: 'Les ventes par jour de la semaine', level: 2,
            task: ['Lisez `sales.csv` avec les dates, et rangez dans `busiest_day` le **nom du jour** qui a le plus de commandes (en anglais, par exemple `"Monday"`).'],
            starter: 'import pandas as pd\n',
            check: py`
              import pandas as pd
              s = pd.read_csv("sales.csv", parse_dates=["date"])
              check(busiest_day == s["date"].dt.day_name().value_counts().idxmax(), "busiest_day est correct")`,
            hint: '`parse_dates=["date"]`, puis `.dt.day_name().value_counts().idxmax()`',
            solution: py`
              import pandas as pd
              sales = pd.read_csv("sales.csv", parse_dates=["date"])
              busiest_day = sales["date"].dt.day_name().value_counts().idxmax()
              print(busiest_day)`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- **Diagnostiquer** : `shape`, `dtypes`, `isna().sum()`, `duplicated().sum()`, `unique()`.', '- Manquantes : `dropna`, `fillna`… et **notez** votre choix. Jamais `fillna(0)` sans réfléchir.',
            '- Types : `pd.to_numeric(..., errors="coerce")`, `pd.to_datetime` / `parse_dates`, puis `.dt`.', '- Texte : `.str.strip() .str.title() .str.replace()`.', '- `drop_duplicates()` ; valeurs impossibles → NaN. Gardez les données brutes intactes (`.copy()`).')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Un rapport de nettoyage', level: 2,
            task: ['Affichez un court **rapport de nettoyage** pour `students_dirty.csv` : une ligne par problème avec son nombre, comme `Lignes en double : 2`. Au moins 4 lignes.'],
            starter: 'import pandas as pd\nraw = pd.read_csv("students_dirty.csv")\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if ":" in l and any(c.isdigit() for c in l)]
              check(len(lines) >= 4, "Au moins 4 lignes du type 'Problème : nombre'")
              check("2" in OUTPUT, "Le nombre de doublons (2) est indiqué")`,
            hint: 'Comptez : doublons, valeurs manquantes, orthographes des villes, âges qui ne sont pas des nombres, notes au-dessus de 20.',
            solution: py`
              import pandas as pd
              raw = pd.read_csv("students_dirty.csv")
              print("Lignes en double :", raw.duplicated().sum())
              print("Valeurs manquantes :", raw.isna().sum().sum())
              print("Orthographes de villes :", raw["city"].nunique(), "pour", raw["city"].str.strip().str.title().nunique(), "vraies villes")
              bad_age = pd.to_numeric(raw["age"], errors="coerce").isna() & raw["age"].notna()
              print("Âges écrits en texte :", bad_age.sum())
              print("Notes au-dessus de 20 :", (raw[["math", "physics", "english"]] > 20).sum().sum())`})
        ]}
      ]}
    ]
  });
})();
