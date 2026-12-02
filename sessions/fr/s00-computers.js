/* Séance 1 · Comment marche un ordinateur — Français
   Premier cours, pour grands débutants : aucune connaissance de Python nécessaire.
   Les blocs de code sont des démonstrations : on appuie sur Exécuter et on observe. */
(function () {
  const {text, code, quiz, predict, exercise, note, teacher, py} = B;

  Course.session({
    id: 's00',
    intro: 'Avant d’écrire des programmes, comprenons la machine qui les exécute. Qu’y a-t-il dans un ordinateur ? Comment se souvient-il d’une photo ou d’une note ? Qu’est-ce qu’un « programme », exactement ?',
    goals: ['nommer les principales parties d’un ordinateur et dire à quoi sert chacune', 'faire la différence entre **matériel** et **logiciel**', 'expliquer ce que sont un **bit** et un **octet**, et lire des tailles de fichiers (Ko, Mo, Go)', 'comprendre les **fichiers**, les **dossiers** et le **système d’exploitation**', 'dire ce qu’est un programme et où se place **Python**'],
    parts: [
      {title: 'Qu’est-ce qu’un ordinateur ?', steps: [
        {title: 'Une machine qui suit des instructions', blocks: [
          text('Un **ordinateur** est une machine qui fait quatre choses, encore et encore, très vite :',
            '1. il **reçoit** des informations (**entrée**) : vous tapez une touche, touchez l’écran, parlez dans un micro ;',
            '2. il **traite** ces informations : il calcule, compare, trie ;',
            '3. il **montre** un résultat (**sortie**) : du texte à l’écran, un son, une page imprimée ;',
            '4. il **garde** des informations pour plus tard (**stockage**) : vos photos, vos documents.'),
          text('### Exemple : une application calculatrice', '- **entrée** : vous appuyez sur `1`, `2`, `+`, `3`, `=` ;', '- **traitement** : l’ordinateur calcule 12 + 3 ;', '- **sortie** : l’écran affiche `15` ;', '- **stockage** : certaines calculatrices retiennent le dernier résultat.'),
          text('### Exemple : envoyer un message sur votre téléphone', '- **entrée** : vous tapez « J’arrive » et appuyez sur Envoyer ;', '- **traitement** : le téléphone transforme le texte en données et l’envoie par le réseau ;', '- **sortie** : un signe « envoyé ✓ » apparaît ;', '- **stockage** : le message est gardé dans l’historique de la conversation.'),
          note('ele', 'Tout ordinateur, du téléphone au superordinateur, suit les mêmes 4 étapes : **entrée → traitement → sortie**, plus le **stockage**.'),
          teacher('Demandez à la classe d’autres exemples d’ordinateurs autour d’eux : téléphone, distributeur de billets, télévision, voiture, machine à laver avec écran, caisse enregistreuse. Pour chacun, trouvez l’entrée et la sortie.')
        ]},
        {title: 'Des ordinateurs partout', blocks: [
          text('Un ordinateur n’est pas seulement la boîte sur un bureau. Tout appareil qui suit des instructions pour traiter des informations est un ordinateur :',
            '| Appareil | Entrée | Sortie |', '|---|---|---|',
            '| Ordinateur portable | clavier, pavé tactile, caméra | écran, haut-parleurs |',
            '| Smartphone | écran tactile, micro, caméra | écran, haut-parleur, vibration |',
            '| Distributeur de billets | carte, clavier | écran, billets, reçu |',
            '| Caisse de supermarché | lecteur de code-barres, clavier | écran, ticket imprimé |',
            '| Voiture | pédales, boutons, capteurs | tableau de bord, sons |'),
          text('Aujourd’hui, on emploie le mot « ordinateur » pour tous. Ils diffèrent par la taille et la puissance, mais ils sont faits des mêmes sortes de pièces.')
        ]},
        {title: 'Matériel et logiciel', blocks: [
          text('Un ordinateur est fait de deux sortes de choses :',
            '- le **matériel** (hardware) : les parties physiques, ce qu’on peut **toucher**. L’écran, le clavier, les puces à l’intérieur, les câbles.',
            '- le **logiciel** (software) : les **instructions** qui disent au matériel quoi faire. On ne peut pas les toucher : ce sont des informations. Le système d’exploitation, WhatsApp, un navigateur web, un jeu, et bientôt vos propres programmes Python.'),
          text('### Une comparaison de tous les jours', 'Pensez à une **guitare** et à une **chanson**. La guitare est le matériel : du bois et des cordes. La chanson est le logiciel : une liste d’instructions (quelles notes, dans quel ordre). La même guitare peut jouer des milliers de chansons ; la même chanson peut être jouée sur beaucoup de guitares.'),
          text('| Matériel (on le touche) | Logiciel (des instructions) |', '|---|---|', '| clavier, souris, écran | Windows, Android, Linux |', '| processeur, barrettes de mémoire | WhatsApp, Chrome, Excel |', '| disque dur, clé USB | un jeu, une calculatrice |', '| imprimante, haut-parleurs | vos futurs programmes Python |'),
          note('bug', 'Un « ordinateur lent » peut être un problème de matériel (trop peu de mémoire) **ou** de logiciel (trop de programmes ouverts, un virus). La solution n’est pas la même.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Vous prenez une photo avec votre téléphone. Quelle partie est l’**entrée** ?', options: [
            {t: 'La photo qui apparaît à l’écran', why: 'C’est la sortie.'},
            {t: 'La caméra qui capte la lumière', ok: true, why: 'La caméra fait **entrer** l’information dans le téléphone.'},
            {t: 'La photo enregistrée dans la galerie', why: 'C’est le stockage.'}
          ]}),
          quiz({q: 'Lequel est un **logiciel** ?', options: [
            {t: 'Le clavier', why: 'On peut le toucher : matériel.'}, {t: 'L’écran', why: 'On peut le toucher : matériel.'}, {t: 'Le navigateur Chrome', ok: true, why: 'C’est une liste d’instructions : un logiciel.'}, {t: 'Le câble USB', why: 'On peut le toucher : matériel.'}]}),
          quiz({q: 'Un distributeur vous donne des billets. Dans les 4 étapes, les billets qui sortent sont…', options: [
            {t: 'l’entrée', why: 'L’entrée va dans la machine : votre carte, votre code.'}, {t: 'le traitement', why: 'Le traitement, ce sont les vérifications et calculs à l’intérieur.'}, {t: 'la sortie', ok: true, why: 'C’est le résultat que la machine vous rend.'}, {t: 'le stockage', why: 'Le stockage garde des informations pour plus tard.'}]})
        ]}
      ]},

      {title: 'Les parties d’un ordinateur', steps: [
        {title: 'Le processeur (CPU) : le cerveau qui calcule', blocks: [
          text('Le **processeur**, ou **CPU** (Central Processing Unit), est la puce qui **exécute les instructions** : il additionne, compare, déplace des données. Tout programme, d’un jeu à Python, finit en une longue liste de toutes petites instructions pour le CPU.',
            'Il est très rapide : un processeur à **3 GHz** (gigahertz) fait environ **3 milliards** d’étapes élémentaires par seconde. Un CPU moderne a plusieurs **cœurs** : plusieurs petits processeurs qui travaillent en même temps.'),
          text('### Exemple', 'Pour calculer `12 + 3`, le processeur fait quelques toutes petites étapes : prendre 12, prendre 3, les additionner, ranger le résultat quelque part. Il le fait en moins d’un milliardième de seconde.'),
          code(py`
            total = 0
            for i in range(1000000):
                total = total + i
            print(total)`, {title: 'Regardez le processeur travailler', note: 'Inutile de comprendre ce code pour l’instant : appuyez simplement sur **Exécuter**. Le processeur additionne un million de nombres, et la réponse apparaît presque tout de suite.'}),
          note('ele', 'CPU = la partie qui **calcule et suit les instructions**. Sa vitesse se mesure en **GHz**.')
        ]},
        {title: 'La mémoire (RAM) : le bureau de travail', blocks: [
          text('La **mémoire vive**, ou **RAM** (Random Access Memory), est l’endroit où l’ordinateur garde ce sur quoi il travaille **en ce moment** : les programmes ouverts, le document que vous tapez, les variables de votre programme Python.',
            'Pensez à un **bureau de travail** : les documents que vous utilisez sont posés dessus, prêts à être lus. Un plus grand bureau permet de travailler sur plus de choses à la fois.',
            '- La RAM est **très rapide** à lire et à écrire pour le processeur.', '- La RAM est **temporaire** : quand on éteint l’ordinateur, tout ce qui est dans la RAM est **perdu**.',
            'Tailles courantes aujourd’hui : 4 Go, 8 Go, 16 Go de RAM.'),
          text('### Exemple', 'Vous écrivez un texte et le courant coupe avant que vous l’ayez enregistré : le texte était seulement dans la RAM, il est donc perdu. C’est pour cela que les programmes vous demandent d’« enregistrer » votre travail.'),
          note('pip', 'Dans ce cours, quand vous créez une variable comme `price = 1150`, la valeur 1150 est rangée dans la **RAM** tant que la page est ouverte.')
        ]},
        {title: 'Le stockage (disque) : l’armoire', blocks: [
          text('Le **stockage** garde les informations **de façon permanente**, même quand l’ordinateur est éteint : vos fichiers, vos photos, les programmes installés, le système d’exploitation.',
            'Si la RAM est le bureau, le stockage est l’**armoire** : plus grande, mais plus lente à atteindre. Pour travailler sur un document, l’ordinateur le sort de l’armoire (stockage) et le pose sur le bureau (RAM).',
            'Les sortes de stockage :', '- **HDD** (disque dur) : un disque qui tourne, bon marché, plus lent ;', '- **SSD** : des puces, sans pièce mobile, beaucoup plus rapide ;', '- **clé USB**, **carte mémoire** d’un téléphone ou d’un appareil photo ;', '- le **cloud** : vos fichiers sur les ordinateurs de quelqu’un d’autre, atteints par internet (Google Drive, iCloud…).'),
          text('| | RAM (mémoire vive) | Stockage (disque) |', '|---|---|---|', '| Rôle | ce sur quoi on travaille **maintenant** | ce qu’on **garde** |', '| Vitesse | très rapide | plus lent |', '| Taille (courante) | 8 Go | de 256 Go à 1 To |', '| Courant coupé | **effacé** | **gardé** |', '| Comparaison | le bureau | l’armoire |'),
          note('bug', 'On dit souvent « mémoire » pour les deux. Les publicités de téléphones disent « 128 Go » : c’est le **stockage**. « 8 Go de RAM », c’est la **mémoire** de travail.')
        ]},
        {title: 'Les périphériques d’entrée et de sortie', blocks: [
          text('Les **périphériques d’entrée** font **entrer** l’information dans l’ordinateur ; les **périphériques de sortie** la font **sortir** vers nous.',
            '| Entrée | Sortie |', '|---|---|',
            '| clavier | écran (moniteur) |', '| souris, pavé tactile | haut-parleurs, casque |', '| micro | imprimante |', '| caméra, webcam | projecteur |', '| scanner, lecteur de code-barres | vibration d’un téléphone |'),
          text('Certains appareils sont **les deux** : un **écran tactile** montre des images (sortie) et sent votre doigt (entrée). Une **carte réseau** (Wi-Fi) envoie et reçoit des données.'),
          text('### Les touches que vous utiliserez dans ce cours', '- **Entrée** : aller à la ligne ;', '- **Tab** : décaler une ligne (4 espaces) — très important en Python ;', '- **Maj** (Shift) : majuscules et symboles comme `" ( ) : { }` ;', '- **Ctrl+C / Ctrl+V** : copier / coller ;', '- **Ctrl+Entrée** : exécuter le bloc de code dans ce cours.'),
          teacher('Vérifiez que chacun sait taper `" ( ) [ ] { } : _ #` sur son clavier (AZERTY français et claviers arabes diffèrent). Prenez 5 minutes : cela fait gagner du temps à chaque séance.')
        ]},
        {title: 'La carte mère et l’alimentation', blocks: [
          text('Toutes les pièces doivent être reliées et alimentées en électricité :',
            '- la **carte mère** est la grande carte à l’intérieur de l’ordinateur qui **relie** tout : CPU, RAM, stockage, et les ports (USB, écran, réseau) ;',
            '- l’**alimentation** (ou la **batterie** d’un portable ou d’un téléphone) donne l’électricité à toutes les pièces ;',
            '- les **ports** et les **câbles** (USB, HDMI, chargeur) relient les appareils extérieurs.'),
          text('### Tout ensemble : ouvrir une photo', '1. Vous **cliquez** sur la photo (entrée : souris).', '2. Le fichier de la photo est lu sur le **stockage** (SSD) et copié dans la **RAM**.', '3. Le **CPU** décode les données de la photo en points colorés.', '4. L’**écran** l’affiche (sortie).', 'Toutes ces pièces se parlent par la **carte mère**.'),
          note('ele', 'CPU = **calcule**. RAM = **travaille maintenant** (temporaire). Stockage = **garde** (permanent). Entrées/sorties = **dialoguent avec nous**. Carte mère = **relie** tout.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Quelle partie **exécute les instructions** d’un programme ?', options: [
            {t: 'La RAM', why: 'La RAM garde les données utilisées ; elle ne calcule pas.'}, {t: 'Le processeur (CPU)', ok: true, why: 'Le CPU suit les instructions, l’une après l’autre, très vite.'}, {t: 'Le disque dur', why: 'Le disque range les fichiers.'}]}),
          quiz({q: 'Vous tapez un long texte, le courant coupe avant l’enregistrement. Pourquoi le texte est-il perdu ?', options: [
            {t: 'Parce qu’il était seulement dans la RAM, effacée sans courant', ok: true, why: 'Enregistrer le copie sur le stockage, qui le garde.'},
            {t: 'Parce que le processeur l’a supprimé', why: 'Le processeur ne décide pas de supprimer.'},
            {t: 'Parce que l’écran s’est éteint', why: 'L’écran ne fait qu’afficher ; il ne stocke rien.'}
          ]}),
          quiz({q: 'Un téléphone est vendu avec « 128 Go ». Qu’est-ce que c’est ?', options: [
            {t: 'La RAM', why: 'Les téléphones ont de 4 à 12 Go de RAM.'}, {t: 'Le stockage', ok: true, why: '128 Go, c’est la place pour les applications, les photos et les fichiers.'}, {t: 'La vitesse du processeur', why: 'La vitesse du processeur s’exprime en GHz.'}]}),
          quiz({q: 'Quel appareil est **à la fois** entrée et sortie ?', options: [
            {t: 'Une imprimante', why: 'Sortie seulement.'}, {t: 'Un clavier', why: 'Entrée seulement.'}, {t: 'Un écran tactile', ok: true, why: 'Il montre des images et sent votre doigt.'}, {t: 'Un haut-parleur', why: 'Sortie seulement.'}]})
        ]}
      ]},

      {title: 'Bits, octets et données', steps: [
        {title: 'Tout est 0 et 1', blocks: [
          text('Dans l’ordinateur, l’information circule sous forme d’**électricité** : un fil a du courant ou non, un minuscule interrupteur est allumé ou éteint. L’ordinateur ne connaît donc que **deux** états, notés **1** (allumé) et **0** (éteint).',
            'Un 0-ou-1 s’appelle un **bit** (binary digit, chiffre binaire). Avec plus de bits, on peut compter plus loin :',
            '| Bits | Combinaisons possibles | Combien |', '|---|---|---|',
            '| 1 bit | 0, 1 | 2 |', '| 2 bits | 00, 01, 10, 11 | 4 |', '| 3 bits | 000, 001, … 111 | 8 |', '| 8 bits | 00000000 … 11111111 | 256 |'),
          text('Chaque bit en plus **double** le nombre de combinaisons. Avec 8 bits, on peut écrire 256 valeurs différentes : assez pour tous les nombres de 0 à 255.'),
          code(py`
            print(bin(5))
            print(bin(12))
            print(bin(255))`, {title: 'Des nombres écrits en binaire', note: 'Appuyez sur **Exécuter**. `bin` montre un nombre en binaire (`0b` veut juste dire « binaire »). 5 s’écrit `101` : 4 + 0 + 1.'}),
          note('pip', 'En binaire, les positions valent 1, 2, 4, 8, 16… (chacune le double de la précédente). `101` = 4 + 0 + 1 = 5. `1100` = 8 + 4 + 0 + 0 = 12.')
        ]},
        {title: 'Octets et tailles', blocks: [
          text('Les bits sont regroupés par 8 : **8 bits = 1 octet** (en anglais *byte*). Les tailles des fichiers et des mémoires se comptent en octets :',
            '| Unité | Taille | Exemple |', '|---|---|---|',
            '| 1 octet (o) | 8 bits | une lettre comme `A` |', '| 1 kilo-octet (Ko) | ≈ 1 000 octets | un court SMS |', '| 1 méga-octet (Mo) | ≈ 1 000 Ko | une photo de téléphone fait 2 à 5 Mo ; une chanson environ 4 Mo |',
            '| 1 giga-octet (Go) | ≈ 1 000 Mo | un film fait 1 à 4 Go |', '| 1 téra-octet (To) | ≈ 1 000 Go | un gros disque dur |'),
          code(py`
            phone_storage_gb = 64
            photo_mb = 4
            photos = phone_storage_gb * 1000 // photo_mb
            print("Un téléphone de", phone_storage_gb, "Go peut contenir environ", photos, "photos")`, {title: 'Combien de photos dans un téléphone ?', note: 'Appuyez sur **Exécuter**, puis changez 64 en 128 et relancez.'}),
          note('bug', 'Petit **b** = bit, grand **B** ou **o** = octet. Les débits internet sont en **bits** par seconde (20 Mbit/s), les tailles de fichiers en **octets** (20 Mo) : 8 fois de différence !')
        ]},
        {title: 'Le texte dans l’ordinateur', blocks: [
          text('Si l’ordinateur ne connaît que des nombres, comment garde-t-il du **texte** ? Chaque caractère reçoit un **code numérique** : `A` vaut 65, `B` vaut 66, `a` vaut 97, une espace vaut 32… Cette liste de codes s’appelle **Unicode** ; elle couvre tous les alphabets, y compris l’arabe, et même les emojis.',
            'Pour enregistrer du texte dans un fichier, ces nombres sont écrits en octets (la façon la plus courante s’appelle **UTF-8**). Une lettre latine prend 1 octet ; une lettre accentuée comme `é` en prend 2 ; une lettre arabe en prend 2.'),
          code(py`
            print(ord("A"), ord("B"), ord("a"))
            print(chr(72), chr(105))
            print(len("Bonjour".encode("utf-8")), "octets pour Bonjour")
            print(len("été".encode("utf-8")), "octets pour été")`, {title: 'Les lettres sont des nombres', note: '`ord` donne le code d’un caractère, `chr` fait l’inverse. Appuyez sur **Exécuter**.'}),
          text('Les images et les sons marchent de la même façon : une photo est une grille de points colorés (**pixels**), chaque couleur est rangée sous forme de nombres ; un son est une longue liste de nombres qui décrivent la vibration.'),
          note('ele', 'Pour un ordinateur, **tout est nombre**, rangé en bits : nombres, texte, photos, musique. L’analyse de données, c’est l’art de lire ces nombres pour comprendre le monde.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Combien de bits y a-t-il dans **un octet** ?', options: [
            {t: '2', why: 'C’est le nombre de valeurs d’un bit.'}, {t: '8', ok: true, why: '8 bits = 1 octet.'}, {t: '1000', why: '1000 octets ≈ 1 kilo-octet.'}]}),
          quiz({q: 'Lequel est le **plus grand** ?', options: [
            {t: '1 Ko', why: 'Un kilo-octet, c’est environ mille octets.'}, {t: '1 Mo', why: 'Un méga-octet, c’est environ mille Ko.'}, {t: '1 Go', ok: true, why: 'Un giga-octet, c’est environ mille Mo.'}]}),
          predict({q: 'Le nombre binaire `110` vaut… (les positions valent 4, 2, 1)', code: py`print(int("110", 2))`,
            options: [{t: '6', ok: true, why: '4 + 2 + 0 = 6.'}, {t: '110', why: 'En binaire, 110 ne vaut pas cent dix.'}, {t: '3', why: 'Comptez les positions : 4, 2, 1.'}]}),
          quiz({q: 'Une photo fait 3 Mo. Combien en tient-il (environ) sur une carte mémoire de 3 Go ?', options: [
            {t: 'Environ 1', why: '3 Go, c’est mille fois plus que 3 Mo.'}, {t: 'Environ 1 000', ok: true, why: '3 Go ≈ 3 000 Mo, et 3 000 / 3 = 1 000.'}, {t: 'Environ 9', why: 'Ne multipliez pas 3 × 3 : divisez 3 000 Mo par 3 Mo.'}]})
        ]}
      ]},

      {title: 'Logiciels, fichiers et programmes', steps: [
        {title: 'Le système d’exploitation', blocks: [
          text('Le **système d’exploitation** (OS) est le logiciel principal d’un ordinateur. Il démarre en premier quand on allume l’ordinateur, et il gère tout :',
            '- il partage le **processeur** et la **RAM** entre les programmes ouverts ;', '- il organise le **stockage** en fichiers et dossiers ;', '- il parle aux **périphériques** (clavier, écran, imprimante, Wi-Fi) ;', '- il affiche le bureau, les fenêtres, les icônes.',
            'Exemples : **Windows**, **macOS**, **Linux** sur les ordinateurs ; **Android** et **iOS** sur les téléphones.'),
          text('### Exemple', 'Quand vous cliquez sur « Imprimer », le traitement de texte ne parle pas directement à l’imprimante : il le demande au **système d’exploitation**, qui sait parler à cette imprimante.'),
          note('pip', 'Les **applications** (WhatsApp, Chrome, Excel) tournent **par-dessus** le système d’exploitation. Python aussi : c’est un programme que le système d’exploitation démarre.')
        ]},
        {title: 'Fichiers, dossiers et extensions', blocks: [
          text('Sur le stockage, l’information est rangée dans des **fichiers**. Un fichier a un **nom** et en général une **extension**, les lettres après le point, qui disent de quelle sorte de fichier il s’agit :',
            '| Extension | Sorte de fichier | Ouvert avec |', '|---|---|---|',
            '| `.txt` | texte simple | un éditeur de texte |', '| `.docx` | document Word | Word |', '| `.jpg`, `.png` | image | visionneuse de photos |', '| `.mp3` | son | lecteur de musique |',
            '| `.csv` | un tableau de données, en texte | Excel, **Python** |', '| `.py` | un programme Python | **Python** |'),
          text('Les fichiers sont rangés dans des **dossiers** (répertoires), qui peuvent contenir d’autres dossiers. Le **chemin** d’un fichier est la liste des dossiers à traverser pour l’atteindre :',
            '> `C:\\Users\\Aminata\\Documents\\cours\\bac.csv` (Windows)', '> `/home/aminata/Documents/cours/bac.csv` (Linux, macOS)',
            'Lisez-le comme une adresse : sur le disque C, dans Users, dans Aminata, dans Documents, dans cours, le fichier bac.csv.'),
          code(py`
            with open("bac.csv") as f:
                print(f.read())`, {title: 'Un vrai fichier de données', note: 'Appuyez sur **Exécuter** : voici `bac.csv`, les vrais résultats du bac mauritanien. Ce n’est que du texte : une ligne par année, des valeurs séparées par des virgules. Nous l’analyserons dans ce cours.'}),
          note('bug', 'Beaucoup d’ordinateurs **cachent les extensions**. Si vous enregistrez `data.csv` et qu’il devient `data.csv.txt`, Python ne trouvera pas `data.csv`. Activez « afficher les extensions » dans votre explorateur de fichiers.')
        ]},
        {title: 'Qu’est-ce qu’un programme ? Où se place Python ?', blocks: [
          text('Un **programme** est une liste d’instructions écrites pour l’ordinateur. Mais le processeur ne comprend que des instructions très simples en binaire, impossibles à lire pour un humain. Alors on écrit les programmes dans un **langage de programmation**, plus proche du langage humain, et un traducteur les transforme en instructions pour le processeur.',
            '**Python** est l’un de ces langages, et le plus utilisé pour l’analyse de données. Le programme qui lit le code Python et le fait exécuter par le processeur s’appelle l’**interpréteur** Python.'),
          text('### Le trajet d’une ligne de Python', '1. Vous **tapez** `print(2 + 3)` (entrée : clavier).', '2. Le texte est gardé dans la **RAM**.', '3. L’**interpréteur Python** le lit et le transforme en instructions pour le CPU.', '4. Le **CPU** calcule 2 + 3 = 5.', '5. Le résultat `5` apparaît à l’**écran** (sortie).'),
          code(py`print(2 + 3)`, {title: 'Votre toute première ligne de Python', note: 'Appuyez sur **Exécuter**. À la prochaine séance, vous saurez exactement comment cela marche.'}),
          text('### Pourquoi Python ?', '- il se lit presque comme de l’anglais : `print`, `if`, `for` ;', '- il est gratuit et marche sur Windows, macOS, Linux ;', '- il a d’excellents outils pour les données : **pandas**, **NumPy**, **Matplotlib**, que nous utiliserons en phase 2.')
        ]},
        {title: 'Où nous allons exécuter Python', blocks: [
          text('Python peut tourner à plusieurs endroits. Dans ce cours :',
            '- **ce site** : Python tourne **dans votre navigateur web**. Rien à installer. Votre code et votre progression sont enregistrés dans le navigateur.',
            '- plus tard, sur votre ordinateur : **Google Colab** (en ligne, gratuit) ou **Jupyter** / **Anaconda** (installés), les outils des analystes de données professionnels.'),
          text('### Comment marchent les blocs de code sombres', '1. Le bloc contient du code Python ; vous pouvez **cliquer dedans et le modifier**.', '2. **▶ Exécuter** (ou Ctrl+Entrée) envoie le code à Python.', '3. Le résultat apparaît **sous** le bloc.', '4. **↺** remet le code d’origine si vous avez tout cassé.'),
          note('ele', 'Vous ne pouvez pas casser l’ordinateur en exécutant du code dans ce cours. Essayez, trompez-vous, lisez les messages : c’est comme cela que tout le monde apprend à programmer.')
        ]},
        {title: 'Vérifiez vos connaissances', review: true, blocks: [
          quiz({q: 'Lequel est un **système d’exploitation** ?', options: [
            {t: 'Android', ok: true, why: 'Il gère le processeur, la mémoire, le stockage et les périphériques du téléphone.'}, {t: 'WhatsApp', why: 'Une application qui tourne par-dessus le système d’exploitation.'}, {t: 'Python', why: 'Un langage de programmation.'}, {t: 'Un SSD', why: 'Un appareil de stockage (matériel).'}]}),
          quiz({q: 'Quelle sorte de fichier est `results.csv` ?', options: [
            {t: 'Une image', why: 'Les images sont en .jpg ou .png.'}, {t: 'Un tableau de données, écrit en texte', ok: true, why: 'CSV = des valeurs séparées par des virgules. Python le lit facilement.'}, {t: 'Un programme Python', why: 'Les programmes Python finissent par .py.'}]}),
          quiz({q: 'Que fait l’**interpréteur** Python ?', options: [
            {t: 'Il traduit le code Python en instructions que le processeur exécute', ok: true, why: 'Le CPU ne sait pas lire Python directement.'}, {t: 'Il range les fichiers sur le disque', why: 'C’est le stockage, géré par le système d’exploitation.'}, {t: 'Il affiche le bureau', why: 'C’est le système d’exploitation.'}]}),
          predict({q: 'Qu’affiche ce code ?', code: py`print(10 + 5)`, options: [{t: '15', ok: true, why: 'Python calcule 10 + 5 et affiche le résultat.'}, {t: '10 + 5', why: 'Sans guillemets, Python calcule.'}, {t: '105', why: 'Ce sont des nombres, pas du texte.'}]})
        ]}
      ]},

      {title: 'Pratique', steps: [
        {title: 'À vous de jouer', blocks: [
          note('pip', 'Vous n’avez pas besoin de connaître Python. Chaque exercice vous demande de **changer une petite chose** dans le code, puis d’appuyer sur **✓ Vérifier**.'),
          exercise({title: 'Dire bonjour', level: 1,
            task: ['Le code affiche `Bonjour`. Remplacez le mot **Bonjour** (entre les guillemets) par **votre prénom**, gardez les guillemets, puis appuyez sur **✓ Vérifier**.'],
            starter: 'print("Bonjour")\n',
            check: py`
              shown = OUTPUT.strip()
              check(shown != "", "Quelque chose est affiché")
              check(shown != "Bonjour", "Le texte est votre prénom, pas Bonjour")`,
            hint: 'Changez seulement le mot entre les deux `"`. Par exemple : `print("Aminata")`.',
            solution: py`print("Aminata")`}),
          exercise({title: 'Un téléphone plus grand', level: 1,
            task: ['Ce code calcule combien de photos de 4 Mo tiennent dans un téléphone de 64 Go.', 'Votre ami a un téléphone de **128 Go**. Changez **64** en **128**, puis vérifiez.'],
            starter: py`
              storage_gb = 64
              photo_mb = 4
              photos = storage_gb * 1000 // photo_mb
              print(photos, "photos")
              `,
            check: py`
              check(storage_gb == 128, "storage_gb vaut 128")
              check(photos == 32000, "L'ordinateur a trouvé 32000 photos")`,
            hint: 'Seule la première ligne change : `storage_gb = 128`.',
            solution: py`
              storage_gb = 128
              photo_mb = 4
              photos = storage_gb * 1000 // photo_mb
              print(photos, "photos")`}),
          exercise({title: 'Les bits d’un message', level: 2,
            task: ['Un SMS contient **160** lettres ; chaque lettre prend **1 octet**. Combien de **bits** cela fait-il ?', 'À la troisième ligne, remplacez le **0** par le nombre de bits dans un octet.'],
            starter: py`
              letters = 160
              bytes_used = letters * 1
              bits = bytes_used * 0
              print(bits, "bits")
              `,
            check: py`check(bits == 1280, "bits vaut 1280 (160 octets × 8 bits)")`,
            hint: '1 octet = 8 bits. La ligne devient `bits = bytes_used * 8`.',
            solution: py`
              letters = 160
              bytes_used = letters * 1
              bits = bytes_used * 8
              print(bits, "bits")`})
        ]}
      ]},

      {title: 'Bilan', steps: [
        {title: 'Ce qu’il faut retenir', blocks: [
          note('ele', '- Un ordinateur : **entrée → traitement → sortie**, plus le **stockage**.', '- **Matériel** = ce qu’on touche ; **logiciel** = des instructions.',
            '- Le **CPU** calcule ; la **RAM** garde le travail en cours (effacée quand on éteint) ; le **stockage** garde les fichiers (conservés).', '- Tout est **bits** (0/1). **8 bits = 1 octet**. Ko < Mo < Go < To, environ ×1000 à chaque fois.',
            '- Le **système d’exploitation** gère tout ; les fichiers ont des **extensions** (`.csv`, `.py`) et vivent dans des **dossiers**.', '- Un **programme** est une liste d’instructions ; **Python** est le langage, l’**interpréteur** l’exécute.')
        ]},
        {title: 'Devoir', blocks: [
          exercise({homework: true, title: 'Entrées et sorties à la maison', level: 1,
            task: ['Regardez autour de vous à la maison. Affichez **3 périphériques d’entrée** et **3 périphériques de sortie** que vous trouvez, un par ligne, comme l’exemple.', 'Recopiez la première ligne et changez le texte entre les guillemets.'],
            starter: 'print("Entrée : le clavier de mon ordinateur")\n',
            check: py`
              lines = [l for l in OUTPUT.split("\n") if l.strip()]
              check(len(lines) >= 6, "Au moins 6 lignes sont affichées (" + str(len(lines)) + " pour l'instant)")`,
            hint: 'Un `print("…")` par ligne. Par exemple `print("Sortie : l\'écran de la télé")`.',
            solution: py`
              print("Entrée : le clavier de mon ordinateur")
              print("Entrée : la caméra de mon téléphone")
              print("Entrée : la télécommande de la télé")
              print("Sortie : l'écran de la télé")
              print("Sortie : le haut-parleur du téléphone")
              print("Sortie : l'imprimante de l'école")`})
        ]}
      ]}
    ]
  });
})();
