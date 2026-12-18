/* Interface languages. Session content lives in sessions/<lang>/ ; this file only
   holds the words of the interface (buttons, messages, error explanations).
   Language: ?lang=fr in the URL, or the menu in the header (remembered). */
(function () {
  const LANGS = {
    en: {name: 'English', dir: 'ltr'},
    fr: {name: 'Français', dir: 'ltr'},
    ar: {name: 'العربية', dir: 'rtl'}
  };

  const S = {
    en: {
      'nav.plan': 'Plan', 'nav.data': 'Data', 'nav.tp': 'TP', 'nav.lang': 'Language',
      'py.idle': 'Python sleeping', 'py.loading': 'Loading Python…', 'py.ready': 'Python ready', 'py.error': 'Python offline',
      'py.loadingMsg': 'Loading Python… (first time only, about 15 s)', 'py.libs': 'Loading libraries…',
      'py.downloadFail': 'Could not download Python. Check your internet connection, then try again.',
      'py.libFail': 'Could not load a library.',
      'home.how': 'How this course works',
      'home.predict': '<b>Learn, then check.</b> Each part first explains the ideas with examples you can run. The owl’s questions come at the end of the part.',
      'home.run': '<b>Run the code.</b> Every dark code box is real Python. Change it, press ▶ Run (or Ctrl+Enter), see what happens.',
      'home.bug': '<b>Watch out.</b> The bug shows a common mistake, so you recognise it when it happens to you.',
      'home.ele': '<b>Remember.</b> The elephant never forgets: it marks the idea to keep.',
      'home.foot': 'Exercises are checked automatically. Your code and progress are saved in this browser. Python runs inside the page: it needs internet the first time it loads.',
      'home.datasets': 'See the datasets →', 'home.sessionsOf': 'classes of',
      'week': 'Week', 'open': 'Open →', 'soon': 'Soon',
      'lesson.session': 'Class', 'lesson.byEnd': 'By the end you can:', 'lesson.loading': 'Loading the class…',
      'lesson.all': 'Show everything', 'lesson.present': '▶ Present', 'lesson.restart': 'Restart Python', 'lesson.restartTitle': 'Clear all variables of this class',
      'lesson.restarted': 'Python restarted ✓', 'lesson.reset': 'Reset progress', 'lesson.resetSure': 'Click again to erase your code and progress',
      'lesson.continue': 'Continue', 'lesson.goto': 'Go to step', 'lesson.enterHint': 'Shortcut: Enter', 'lesson.part': 'Part', 'lesson.review': 'Check your understanding',
      'lesson.end': 'End of the class', 'lesson.endEx': 'Exercises solved', 'lesson.endQ': 'Questions right at the first try',
      'lesson.saved': 'Your code is saved in this browser.', 'lesson.next': 'Next class →', 'lesson.prev': '← Previous class',
      'lesson.leave': 'Esc · Leave', 'lesson.back': '← Course plan',
      'lesson.fallback': 'This class is not translated yet: it is shown in English.',
      'data.title': 'Datasets of the course', 'data.intro': 'These files exist inside the in-browser Python: <code>pd.read_csv("bac.csv")</code> just works. You can also download them for Jupyter or Colab.',
      'data.rows': 'rows', 'data.real': 'real data', 'data.fake': 'practice data', 'data.source': 'Source', 'data.download': '⬇ Download',
      'cell.python': 'Python', 'cell.run': '▶ Run', 'cell.running': 'Running…', 'cell.reset': 'Reset the code',
      'cell.empty': '(no output — the code ran, but printed nothing)', 'cell.loading': 'Loading Python in your browser… the first time takes about 15 seconds.',
      'cell.full': 'Full message', 'cell.chart': 'Chart produced by the code',
      'q.check': 'Check', 'q.show': 'Show answer', 'q.exactly': 'Exactly!', 'q.answerIs': 'The answer is', 'q.notQuite': 'Not quite.', 'q.again': 'Try another option.',
      'q.predict': 'What will this code print?', 'q.runIt': '▶ Run it to check',
      'ex.exercise': 'Exercise', 'ex.homework': 'Homework', 'ex.solved': '✓ Solved', 'ex.code': 'Your code', 'ex.check': '✓ Check',
      'ex.again': 'Start again', 'ex.hint': '💡 Hint', 'ex.hintLabel': 'Hint', 'ex.showSol': 'Show solution', 'ex.solution': 'A possible solution',
      'ex.copy': 'Copy into the editor', 'ex.fix': 'Fix the error above, then check again.', 'ex.well': 'Well done! Everything is correct.', 'ex.level': 'Difficulty',
      'ex.missing': 'Your code must create a variable or function called `{0}`.', 'ex.testOk': 'Test {0} · input {1}: correct output', 'ex.testBad': 'Test {0} · input {1}: expected {2} but your program printed {3}', 'ex.testErr': 'Test {0} · input {1}: your program stopped with an error: {2}', 'ex.testNothing': '(nothing)', 'ex.cantRun': 'A check could not run: {0}',
      'm.pip': 'Example', 'm.owl': 'What do you think?', 'm.bug': 'Watch out', 'm.ele': 'Remember', 'm.teacher': 'Teacher notes',
      'err.NameError': 'Python does not know this name. Check the spelling, the capital letters, and that the variable was created in a cell you already ran.',
      'err.SyntaxError': 'Python cannot read this line. Look for a missing bracket, quote, colon (:) or comma.',
      'err.IndentationError': 'The spaces at the start of a line are wrong. Inside if / for / def, each line needs the same indentation (4 spaces).',
      'err.TypeError': 'You mixed types that do not go together (for example text + number). Convert with int(), float() or str().',
      'err.ValueError': 'The type is right but the value is not, for example int("hello").',
      'err.ZeroDivisionError': 'You divided by zero.',
      'err.IndexError': 'This position does not exist in the list. Remember: the first position is 0 and the last is len(x) - 1.',
      'err.KeyError': 'This key (or column) does not exist. Check its exact spelling.',
      'err.AttributeError': 'This object has no such method or attribute. Check the spelling, or the type of the object.',
      'err.FileNotFoundError': 'No file with this name. Check the name and the extension.',
      'err.ModuleNotFoundError': 'This library is not available here.'
    },
    fr: {
      'nav.plan': 'Plan', 'nav.data': 'Données', 'nav.tp': 'TP', 'nav.lang': 'Langue',
      'py.idle': 'Python en veille', 'py.loading': 'Chargement de Python…', 'py.ready': 'Python prêt', 'py.error': 'Python hors ligne',
      'py.loadingMsg': 'Chargement de Python… (la première fois seulement, environ 15 s)', 'py.libs': 'Chargement des bibliothèques…',
      'py.downloadFail': 'Impossible de télécharger Python. Vérifiez votre connexion internet, puis réessayez.',
      'py.libFail': 'Impossible de charger une bibliothèque.',
      'home.how': 'Comment fonctionne ce cours',
      'home.predict': '<b>Comprendre, puis vérifier.</b> Chaque partie explique d’abord les idées avec des exemples à exécuter. Les questions du hibou arrivent à la fin de la partie.',
      'home.run': '<b>Exécutez le code.</b> Chaque bloc sombre est du vrai Python. Modifiez-le, appuyez sur ▶ Exécuter (ou Ctrl+Entrée), observez.',
      'home.bug': '<b>Attention.</b> La coccinelle montre une erreur fréquente, pour que vous la reconnaissiez quand elle vous arrivera.',
      'home.ele': '<b>À retenir.</b> L’éléphant n’oublie jamais : il marque l’idée à garder.',
      'home.foot': 'Les exercices sont corrigés automatiquement. Votre code et votre progression sont enregistrés dans ce navigateur. Python tourne dans la page : il faut internet au premier chargement.',
      'home.datasets': 'Voir les jeux de données →', 'home.sessionsOf': 'séances de',
      'week': 'Semaine', 'open': 'Ouvrir →', 'soon': 'Bientôt',
      'lesson.session': 'Séance', 'lesson.byEnd': 'À la fin, vous saurez :', 'lesson.loading': 'Chargement de la séance…',
      'lesson.all': 'Tout afficher', 'lesson.present': '▶ Présenter', 'lesson.restart': 'Redémarrer Python', 'lesson.restartTitle': 'Effacer toutes les variables de cette séance',
      'lesson.restarted': 'Python redémarré ✓', 'lesson.reset': 'Réinitialiser', 'lesson.resetSure': 'Cliquez encore pour effacer votre code et votre progression',
      'lesson.continue': 'Continuer', 'lesson.goto': "Aller à l'étape", 'lesson.enterHint': 'Raccourci : Entrée', 'lesson.part': 'Partie', 'lesson.review': 'Vérifiez vos connaissances',
      'lesson.end': 'Fin de la séance', 'lesson.endEx': 'Exercices réussis', 'lesson.endQ': 'Questions justes du premier coup',
      'lesson.saved': 'Votre code est enregistré dans ce navigateur.', 'lesson.next': 'Séance suivante →', 'lesson.prev': '← Séance précédente',
      'lesson.leave': 'Échap · Quitter', 'lesson.back': '← Plan du cours',
      'lesson.fallback': 'Cette séance n’est pas encore traduite : elle est affichée en anglais.',
      'data.title': 'Les jeux de données du cours', 'data.intro': 'Ces fichiers existent dans le Python du navigateur : <code>pd.read_csv("bac.csv")</code> fonctionne directement. Vous pouvez aussi les télécharger pour Jupyter ou Colab.',
      'data.rows': 'lignes', 'data.real': 'données réelles', 'data.fake': 'données d’entraînement', 'data.source': 'Source', 'data.download': '⬇ Télécharger',
      'cell.python': 'Python', 'cell.run': '▶ Exécuter', 'cell.running': 'Exécution…', 'cell.reset': 'Remettre le code d’origine',
      'cell.empty': '(aucune sortie — le code a tourné, mais n’a rien affiché)', 'cell.loading': 'Chargement de Python dans votre navigateur… la première fois prend environ 15 secondes.',
      'cell.full': 'Message complet', 'cell.chart': 'Graphique produit par le code',
      'q.check': 'Vérifier', 'q.show': 'Voir la réponse', 'q.exactly': 'Exactement !', 'q.answerIs': 'La réponse est', 'q.notQuite': 'Pas tout à fait.', 'q.again': 'Essayez une autre option.',
      'q.predict': 'Qu’affiche ce code ?', 'q.runIt': '▶ L’exécuter pour vérifier',
      'ex.exercise': 'Exercice', 'ex.homework': 'Devoir', 'ex.solved': '✓ Réussi', 'ex.code': 'Votre code', 'ex.check': '✓ Vérifier',
      'ex.again': 'Recommencer', 'ex.hint': '💡 Indice', 'ex.hintLabel': 'Indice', 'ex.showSol': 'Voir la solution', 'ex.solution': 'Une solution possible',
      'ex.copy': 'Copier dans l’éditeur', 'ex.fix': 'Corrigez l’erreur ci-dessus, puis vérifiez à nouveau.', 'ex.well': 'Bravo ! Tout est correct.', 'ex.level': 'Difficulté',
      'ex.missing': 'Votre code doit créer une variable ou une fonction nommée `{0}`.', 'ex.testOk': 'Test {0} · entrée {1} : sortie correcte', 'ex.testBad': 'Test {0} · entrée {1} : attendu {2} mais votre programme a affiché {3}', 'ex.testErr': 'Test {0} · entrée {1} : votre programme s’est arrêté sur une erreur : {2}', 'ex.testNothing': '(rien)', 'ex.cantRun': 'Une vérification n’a pas pu s’exécuter : {0}',
      'm.pip': 'Exemple', 'm.owl': 'À votre avis ?', 'm.bug': 'Attention', 'm.ele': 'À retenir', 'm.teacher': 'Notes pour l’enseignant',
      'err.NameError': 'Python ne connaît pas ce nom. Vérifiez l’orthographe, les majuscules, et que la variable a été créée dans une cellule déjà exécutée.',
      'err.SyntaxError': 'Python ne peut pas lire cette ligne. Cherchez une parenthèse, un guillemet, deux-points (:) ou une virgule manquants.',
      'err.IndentationError': 'Les espaces en début de ligne sont faux. Dans un if / for / def, chaque ligne doit avoir le même retrait (4 espaces).',
      'err.TypeError': 'Vous mélangez des types incompatibles (par exemple texte + nombre). Convertissez avec int(), float() ou str().',
      'err.ValueError': 'Le type est bon mais pas la valeur, par exemple int("bonjour").',
      'err.ZeroDivisionError': 'Vous avez divisé par zéro.',
      'err.IndexError': 'Cette position n’existe pas dans la liste. Rappel : la première position est 0, la dernière est len(x) - 1.',
      'err.KeyError': 'Cette clé (ou colonne) n’existe pas. Vérifiez son orthographe exacte.',
      'err.AttributeError': 'Cet objet n’a pas cette méthode ou cet attribut. Vérifiez l’orthographe ou le type de l’objet.',
      'err.FileNotFoundError': 'Aucun fichier de ce nom. Vérifiez le nom et l’extension.',
      'err.ModuleNotFoundError': 'Cette bibliothèque n’est pas disponible ici.'
    },
    ar: {
      'nav.plan': 'الخطة', 'nav.data': 'البيانات', 'nav.tp': 'TP', 'nav.lang': 'اللغة',
      'py.idle': 'بايثون في وضع الانتظار', 'py.loading': 'جارٍ تحميل بايثون…', 'py.ready': 'بايثون جاهز', 'py.error': 'بايثون غير متصل',
      'py.loadingMsg': 'جارٍ تحميل بايثون… (في المرة الأولى فقط، حوالي 15 ثانية)', 'py.libs': 'جارٍ تحميل المكتبات…',
      'py.downloadFail': 'تعذّر تنزيل بايثون. تحقق من اتصالك بالإنترنت ثم أعد المحاولة.',
      'py.libFail': 'تعذّر تحميل إحدى المكتبات.',
      'home.how': 'كيف يعمل هذا المقرر',
      'home.predict': '<b>افهم أولًا، ثم تحقّق.</b> يشرح كل جزء الأفكار أولًا بأمثلة يمكنك تشغيلها. أسئلة البومة تأتي في نهاية الجزء.',
      'home.run': '<b>شغّل الشيفرة.</b> كل صندوق داكن هو بايثون حقيقي. غيّره، واضغط ▶ تشغيل (أو Ctrl+Enter)، ولاحظ ما يحدث.',
      'home.bug': '<b>انتبه.</b> الخنفساء تُظهر خطأً شائعًا لتتعرف عليه عندما يحدث لك.',
      'home.ele': '<b>تذكّر.</b> الفيل لا ينسى أبدًا: إنه يُعلِّم الفكرة التي يجب حفظها.',
      'home.foot': 'تُصحَّح التمارين تلقائيًا. تُحفظ شيفرتك وتقدّمك في هذا المتصفح. يعمل بايثون داخل الصفحة: يحتاج إلى الإنترنت عند التحميل الأول.',
      'home.datasets': 'عرض مجموعات البيانات ←', 'home.sessionsOf': 'حصة، مدة كل منها',
      'week': 'الأسبوع', 'open': 'افتح ←', 'soon': 'قريبًا',
      'lesson.session': 'الحصة', 'lesson.byEnd': 'في النهاية ستكون قادرًا على:', 'lesson.loading': 'جارٍ تحميل الحصة…',
      'lesson.all': 'عرض الكل', 'lesson.present': '▶ عرض تقديمي', 'lesson.restart': 'إعادة تشغيل بايثون', 'lesson.restartTitle': 'مسح كل متغيرات هذه الحصة',
      'lesson.restarted': 'أُعيد تشغيل بايثون ✓', 'lesson.reset': 'إعادة التقدّم', 'lesson.resetSure': 'انقر مرة أخرى لمسح شيفرتك وتقدّمك',
      'lesson.continue': 'متابعة', 'lesson.goto': 'انتقل إلى الخطوة', 'lesson.enterHint': 'اختصار: مفتاح Enter', 'lesson.part': 'الجزء', 'lesson.review': 'تحقّق من فهمك',
      'lesson.end': 'نهاية الحصة', 'lesson.endEx': 'التمارين المحلولة', 'lesson.endQ': 'الأسئلة الصحيحة من المحاولة الأولى',
      'lesson.saved': 'شيفرتك محفوظة في هذا المتصفح.', 'lesson.next': 'الحصة التالية ←', 'lesson.prev': '→ الحصة السابقة',
      'lesson.leave': 'Esc · خروج', 'lesson.back': '→ خطة المقرر',
      'lesson.fallback': 'هذه الحصة غير مترجمة بعد: تُعرض بالإنجليزية.',
      'data.title': 'مجموعات بيانات المقرر', 'data.intro': 'هذه الملفات موجودة داخل بايثون المتصفح: <code>pd.read_csv("bac.csv")</code> يعمل مباشرة. يمكنك أيضًا تنزيلها لاستعمالها في Jupyter أو Colab.',
      'data.rows': 'صفًّا', 'data.real': 'بيانات حقيقية', 'data.fake': 'بيانات للتدريب', 'data.source': 'المصدر', 'data.download': '⬇ تنزيل',
      'cell.python': 'بايثون', 'cell.run': '▶ تشغيل', 'cell.running': 'جارٍ التشغيل…', 'cell.reset': 'إرجاع الشيفرة الأصلية',
      'cell.empty': '(لا يوجد ناتج — اشتغلت الشيفرة لكنها لم تطبع شيئًا)', 'cell.loading': 'جارٍ تحميل بايثون في متصفحك… المرة الأولى تستغرق حوالي 15 ثانية.',
      'cell.full': 'الرسالة كاملة', 'cell.chart': 'رسم بياني أنتجته الشيفرة',
      'q.check': 'تحقّق', 'q.show': 'أظهر الجواب', 'q.exactly': 'بالضبط!', 'q.answerIs': 'الجواب هو', 'q.notQuite': 'ليس تمامًا.', 'q.again': 'جرّب خيارًا آخر.',
      'q.predict': 'ماذا ستطبع هذه الشيفرة؟', 'q.runIt': '▶ شغّلها للتحقق',
      'ex.exercise': 'تمرين', 'ex.homework': 'واجب منزلي', 'ex.solved': '✓ محلول', 'ex.code': 'شيفرتك', 'ex.check': '✓ تحقّق',
      'ex.again': 'ابدأ من جديد', 'ex.hint': '💡 تلميح', 'ex.hintLabel': 'تلميح', 'ex.showSol': 'أظهر الحل', 'ex.solution': 'حلّ ممكن',
      'ex.copy': 'انسخه في المحرّر', 'ex.fix': 'أصلح الخطأ أعلاه ثم تحقّق مرة أخرى.', 'ex.well': 'أحسنت! كل شيء صحيح.', 'ex.level': 'الصعوبة',
      'ex.missing': 'يجب أن تُنشئ شيفرتك متغيرًا أو دالة باسم `{0}`.', 'ex.testOk': 'الاختبار {0} · المدخلات {1}: المخرجات صحيحة', 'ex.testBad': 'الاختبار {0} · المدخلات {1}: المتوقع {2} لكن برنامجك عرض {3}', 'ex.testErr': 'الاختبار {0} · المدخلات {1}: توقف برنامجك بسبب خطأ: {2}', 'ex.testNothing': '(لا شيء)', 'ex.cantRun': 'تعذّر تشغيل أحد الاختبارات: {0}',
      'm.pip': 'مثال', 'm.owl': 'ما رأيك؟', 'm.bug': 'انتبه', 'm.ele': 'تذكّر', 'm.teacher': 'ملاحظات للأستاذ',
      'err.NameError': 'بايثون لا يعرف هذا الاسم. تحقق من الإملاء والأحرف الكبيرة، ومن أن المتغير أُنشئ في خلية شغّلتها من قبل.',
      'err.SyntaxError': 'بايثون لا يستطيع قراءة هذا السطر. ابحث عن قوس أو علامة تنصيص أو نقطتين (:) أو فاصلة ناقصة.',
      'err.IndentationError': 'المسافات في بداية السطر خاطئة. داخل if / for / def يجب أن يكون لكل سطر نفس الإزاحة (4 مسافات).',
      'err.TypeError': 'خلطتَ أنواعًا لا تتوافق (مثلًا نص + عدد). حوّل باستعمال int() أو float() أو str().',
      'err.ValueError': 'النوع صحيح لكن القيمة لا، مثل int("مرحبا").',
      'err.ZeroDivisionError': 'قسمتَ على صفر.',
      'err.IndexError': 'هذا الموضع غير موجود في القائمة. تذكّر: الموضع الأول هو 0 والأخير هو len(x) - 1.',
      'err.KeyError': 'هذا المفتاح (أو العمود) غير موجود. تحقق من كتابته بالضبط.',
      'err.AttributeError': 'هذا الكائن لا يملك هذه الطريقة أو الخاصية. تحقق من الإملاء أو من نوع الكائن.',
      'err.FileNotFoundError': 'لا يوجد ملف بهذا الاسم. تحقق من الاسم والامتداد.',
      'err.ModuleNotFoundError': 'هذه المكتبة غير متاحة هنا.'
    }
  };

  const fromUrl = (location.search.match(/[?&]lang=(\w+)/) || [])[1];
  let saved = null;
  try { saved = localStorage.getItem('pycourse:lang'); } catch (e) { /* private mode */ }
  const lang = LANGS[fromUrl] ? fromUrl : LANGS[saved] ? saved : 'en';
  document.documentElement.lang = lang;
  document.documentElement.dir = LANGS[lang].dir;

  // t('key', arg0, arg1…) — falls back to English, then to the key itself.
  function t(key, ...args) {
    const s = (S[lang] && S[lang][key]) || S.en[key] || key;
    return args.length ? s.replace(/\{(\d)\}/g, (m, i) => args[+i]) : s;
  }
  // pick({en, fr, ar}) or a plain string → the right language.
  const pick = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] || v.en || Object.values(v)[0]) : v;

  function setLang(l) {
    if (!LANGS[l] || l === lang) return;
    try { localStorage.setItem('pycourse:lang', l); } catch (e) { /* ignore */ }
    if (fromUrl) location.replace(location.pathname + location.search.replace(/([?&])lang=\w+&?/, '$1').replace(/[?&]$/, '') + location.hash);
    else location.reload();
  }

  window.I18N = {lang, langs: LANGS, t, pick, setLang, rtl: LANGS[lang].dir === 'rtl'};
})();
