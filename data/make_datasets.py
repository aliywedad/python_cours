"""Builds data/datasets.js from the tables below.

Run:  python3 make_datasets.py      (from the data/ folder)

bac.csv is real data. The other files are invented practice data, made
reproducible with a fixed random seed so every student gets the same numbers.
"""
import csv, io, json, random
from pathlib import Path

HERE = Path(__file__).parent
random.seed(2026)

def to_csv(header, rows):
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator="\n")
    w.writerow(header)
    w.writerows(rows)
    return buf.getvalue()

# ---------------------------------------------------------------- bac (real)
YEARS = list(range(2015, 2026))
CAND = [41986, 45026, 49993, 50045, 44717, 49755, 46587, 47251, 44861, 47217, 53148]
ADMIS = [3134, 2667, 3975, 6445, 3245, 7200, 3742, 5655, 6735, 10422, 10002]
bac = [[y, c, a, round(100 * a / c, 1)] for y, c, a in zip(YEARS, CAND, ADMIS)]

# ---------------------------------------------------------------- students (fictional)
NAMES_F = ["Aminata", "Fatimetou", "Mariem", "Khadijetou", "Aicha", "Zeinabou", "Salma", "Lalla", "Vatma", "Mariam",
           "Hawa", "Coumba", "Oumou", "Nana", "Toutou", "Mbarka", "Selma", "Aissata", "Habsa", "Djeneba"]
NAMES_M = ["Mohamed", "Sidi", "Ahmed", "Cheikh", "Oumar", "Brahim", "Moussa", "Yacoub", "Abdallahi", "Isselmou",
           "Mamadou", "Ely", "Mahfoudh", "Hamady", "Samba", "Bouna", "Demba", "Lemine", "Yahya", "Alassane"]
CITIES = ["Nouakchott"] * 5 + ["Nouadhibou"] * 2 + ["Rosso", "Kiffa", "Atar", "Kaédi"]

def score(base, spread=2.5):
    return max(0.0, min(20.0, round(random.gauss(base, spread) * 2) / 2))

students = []
for i in range(40):
    g = "F" if i % 2 == 0 else "M"
    name = (NAMES_F if g == "F" else NAMES_M)[i // 2]
    city = random.choice(CITIES)
    age = random.choice([16, 17, 17, 18, 18, 19])
    hours = random.choice([2, 3, 4, 5, 6, 7, 8, 9, 10, 12])
    ability = 7 + hours * 0.7 + random.gauss(0, 1.6)
    students.append([i + 1, name, g, city, age, score(ability + 0.5), score(ability), score(ability - 0.5 + (1 if g == "F" else 0)),
                     score(ability + 0.3), hours])
STUD_H = ["student_id", "name", "gender", "city", "age", "math", "physics", "french", "english", "study_hours"]

# ---------------------------------------------------------------- students_dirty (fictional, messy on purpose)
dirty = [r[:] for r in students[:24]]
for r in dirty:
    r[3] = random.choice([r[3], r[3].upper(), " " + r[3].lower(), r[3] + " "])
dirty[2][5] = ""            # missing math
dirty[7][6] = ""            # missing physics
dirty[11][5] = ""           # missing math
dirty[5][4] = "17 ans"      # age written as text
dirty[9][4] = ""            # missing age
dirty[14][7] = "12,5"       # comma decimal
dirty[18][5] = 25           # impossible grade (> 20)
dirty[20][2] = "f"          # lowercase gender
dirty.insert(13, dirty[4][:])   # exact duplicate row
dirty.append(dirty[16][:])      # another duplicate
DIRTY_H = STUD_H

# ---------------------------------------------------------------- products + sales (fictional)
products = [
    ["P01", "Rice 25 kg", "Food", 1150], ["P02", "Sugar 1 kg", "Food", 45], ["P03", "Green tea 500 g", "Food", 120],
    ["P04", "Cooking oil 5 L", "Food", 420], ["P05", "Milk powder 400 g", "Food", 160], ["P06", "Phone charger", "Electronics", 150],
    ["P07", "Earphones", "Electronics", 250], ["P08", "Solar lamp", "Electronics", 600], ["P09", "Notebook", "School", 25],
    ["P10", "Pen pack", "School", 40], ["P11", "Backpack", "School", 450], ["P12", "Soap pack", "Home", 90],
]
PROD_H = ["product_id", "product", "category", "unit_price"]
WEIGHT = {"P01": 6, "P02": 14, "P03": 16, "P04": 7, "P05": 8, "P06": 6, "P07": 4, "P08": 3, "P09": 9, "P10": 8, "P11": 3, "P12": 10}
SHOP_CITIES = ["Nouakchott"] * 6 + ["Nouadhibou"] * 3 + ["Rosso"] * 2 + ["Kiffa", "Atar"]
sales = []
import datetime as dt
day = dt.date(2026, 1, 3)
oid = 1001
while day <= dt.date(2026, 6, 30):
    for _ in range(random.choice([0, 1, 1, 1, 2])):
        pid = random.choices(list(WEIGHT), weights=list(WEIGHT.values()))[0]
        if pid in ("P09", "P10", "P11") and day.month in (1, 2) and random.random() < .5:
            pid = "P02"
        q = random.choice([1, 1, 1, 2, 2, 3, 4, 5]) * (3 if pid in ("P02", "P03", "P09", "P10") else 1)
        sales.append([oid, day.isoformat(), pid, random.choice(SHOP_CITIES), q])
        oid += 1
    day += dt.timedelta(days=random.choice([1, 2, 2, 3]))
sales.insert(40, [oid, "2026-02-14", "P13", "Nouakchott", 2])   # product missing from products.csv (for the merge lesson)
SALES_H = ["order_id", "date", "product_id", "city", "quantity"]

DATA = {
    "bac.csv": {
        "about": {"en": "National baccalaureate results in Mauritania, 2015–2025: number of candidates, number admitted, admission rate (%).",
                  "fr": "Résultats nationaux du baccalauréat en Mauritanie, 2015–2025 : nombre de candidats, nombre d’admis, taux d’admission (%).",
                  "ar": "النتائج الوطنية للباكالوريا في موريتانيا، 2015–2025: عدد المترشحين، عدد الناجحين، نسبة النجاح (%)."},
        "source": {"en": "public [rimdata](https://github.com/binorassocies/rimdata) repository; rate = admitted / candidates.",
                   "fr": "dépôt public [rimdata](https://github.com/binorassocies/rimdata) ; taux = admis / candidats.",
                   "ar": "المستودع العام [rimdata](https://github.com/binorassocies/rimdata)؛ النسبة = الناجحون / المترشحون."},
        "fictional": False, "csv": to_csv(["year", "candidates", "admitted", "rate"], bac)},
    "students.csv": {
        "about": {"en": "40 imaginary students: city, age, grades out of 20 in four subjects, weekly study hours.",
                  "fr": "40 élèves imaginaires : ville, âge, notes sur 20 dans quatre matières, heures de révision par semaine.",
                  "ar": "40 تلميذًا خياليًا: المدينة، العمر، الدرجات من 20 في أربع مواد، ساعات المراجعة في الأسبوع."},
        "fictional": True, "csv": to_csv(STUD_H, students)},
    "students_dirty.csv": {
        "about": {"en": "The same kind of table, but **messy on purpose**: missing values, duplicates, text in number columns, inconsistent city names, an impossible grade.",
                  "fr": "Le même genre de tableau, mais **sale exprès** : valeurs manquantes, doublons, texte dans des colonnes de nombres, villes mal écrites, une note impossible.",
                  "ar": "نفس نوع الجدول، لكنه **غير مرتب عمدًا**: قيم ناقصة، صفوف مكررة، نصوص في أعمدة الأرقام، أسماء مدن غير موحدة، ودرجة مستحيلة."},
        "fictional": True, "csv": to_csv(DIRTY_H, dirty)},
    "products.csv": {
        "about": {"en": "12 products of an imaginary shop, with category and unit price in MRU.",
                  "fr": "12 produits d’une boutique imaginaire, avec catégorie et prix unitaire en MRU.",
                  "ar": "12 منتجًا لمتجر خيالي، مع الفئة وسعر الوحدة بالأوقية (MRU)."},
        "fictional": True, "csv": to_csv(PROD_H, products)},
    "sales.csv": {
        "about": {"en": "Orders of the imaginary shop, January–June 2026: date, product, city, quantity. One order uses a product that is not in products.csv (on purpose).",
                  "fr": "Commandes de la boutique imaginaire, janvier–juin 2026 : date, produit, ville, quantité. Une commande utilise un produit absent de products.csv (exprès).",
                  "ar": "طلبيات المتجر الخيالي، يناير–يونيو 2026: التاريخ، المنتج، المدينة، الكمية. إحدى الطلبيات تستعمل منتجًا غير موجود في products.csv (عمدًا)."},
        "fictional": True, "csv": to_csv(SALES_H, sales)},
}

js = "/* Generated by make_datasets.py — edit that script, not this file. */\nwindow.DATASETS = " + json.dumps(DATA, ensure_ascii=False, indent=1) + ";\n"
(HERE / "datasets.js").write_text(js, encoding="utf-8")
for name, d in DATA.items():
    (HERE / "csv").mkdir(exist_ok=True)
    (HERE / "csv" / name).write_text(d["csv"], encoding="utf-8")
print("wrote datasets.js and csv/ :", ", ".join(f"{k} ({v['csv'].count(chr(10)) - 1} rows)" for k, v in DATA.items()))
