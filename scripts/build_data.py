#!/usr/bin/env python3
"""Télécharge les données ouvertes ONISEP (Idéo, enseignement supérieur) depuis
data.gouv.fr et produit web/data/etablissements.js.

ATTENTION : écrit sans avoir pu inspecter le vrai fichier (réseau bloqué lors de
la conception). Les colonnes sont devinées par mots-clés ; la première exécution
affiche les colonnes trouvées pour permettre d'ajuster COLS ci-dessous.

Licence des données : ODbL, source ONISEP. À citer dans l'appli.
"""
import csv, io, json, sys, urllib.request

DATASET = "ideo-actions-de-formation-initiale-univers-enseignement-superieur"
OUT = "web/data/etablissements.js"

# mot-clé (minuscules, sans accent) -> nom logique
COLS = {  # colonnes réelles du fichier ONISEP (relevées dans le journal du premier essai)
    "nom": ["ens) libelle"],
    "ville": ["ens commune"],
    "cp": ["ens code postal"],
    "lat": ["ens latitude"],
    "lon": ["ens longitude"],
    "statut": ["ens statut"],
    "formation": ["for) libelle"],
    "type": ["for type", "for niveau de sortie"],
    "cout": ["af cout scolarite"],
    "duree": ["af duree cycle standard"],
}
import re

CATS = [  # (expression régulière sur le libellé normalisé de la formation, clé de FORM), par priorité
    (r"\bdn made\b", "dnm"), (r"\bbts[a-z]*\b", "bts"), (r"\bbut\b", "but"),
    (r"diplome d'etat d'infirmier", "ifsi"),
    (r"assistant de service social|educateur specialise|educateur de jeunes enfants|moniteur educateur|economie sociale", "soc"),
    (r"master meef|metiers de l'enseignement", "meef"),
    (r"diplome d'ingenieur|titre d'ingenieur", "ing"),
    (r"\bbachelor\b|ecole (superieure )?de commerce|\bcommerce\b|\bmanagement\b", "com"),
    (r"^licence\b", "lic"),
    (r"\bdesigner\b|\bdesign\b|ecole d'art|beaux-arts|\bdnsep\b|\bdnap\b|\bdnat\b", "art"),
    (r"^cap\b|\bcap\b|baccalaureat professionnel|\bbac pro\b", "cap"),
]
EXCLUDE = r"classe preparatoire|\bprepa\b|cycle preparatoire"


def parse_cout(txt, duree=""):
    """Montant annuel en euros d'après le texte de coût ONISEP, sinon None.
    Formats vus : « 20400 euros en 2026 (6800 euros par an) », « 0 euros en 2025 »,
    « 8780 euros en 2026 (gratuit en apprentissage) » (total sur le cycle)."""
    low = norm(txt)
    if not low:
        return None
    def num(s):
        try:
            return float(re.sub(r"[\s\u202f\xa0]", "", s).replace(",", "."))
        except ValueError:
            return None
    m = re.search(r"(\d[\d\s\u202f\xa0.,]*)\s*(?:€|euros?)\s*par\s*ans?", txt)
    if m and num(m.group(1)) is not None and num(m.group(1)) <= 30000:
        return int(num(m.group(1)))
    m = re.match(r"\s*(\d[\d\s\u202f\xa0.,]*)\s*(?:€|euros?)", txt)
    if m:
        v = num(m.group(1))
        if v is None or v > 100000:
            return None
        if v == 0:
            return 0
        y = re.search(r"(\d+)\s*ans?", norm(duree))
        if y and 0 < int(y.group(1)) <= 8:
            return int(round(v / int(y.group(1))))
    return None


def norm(s):
    import unicodedata
    return "".join(c for c in unicodedata.normalize("NFD", str(s).lower()) if unicodedata.category(c) != "Mn")


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "appfutur-data-build"})
    return urllib.request.urlopen(req, timeout=300).read()


def pick(header, keys):
    nh = [norm(h) for h in header]
    for k in keys:
        for i, h in enumerate(nh):
            if k in h:
                return i
    return None


def to_float(v):
    try:
        return float(str(v).replace(",", "."))
    except ValueError:
        return None


def main():
    meta = json.loads(fetch(f"https://www.data.gouv.fr/api/1/datasets/{DATASET}/"))
    res = [r for r in meta["resources"] if (r.get("format") or "").lower() == "csv"]
    print("Ressources CSV :", [(r["title"], r.get("filesize")) for r in res])
    if not res:
        sys.exit("Aucune ressource CSV trouvée")
    res.sort(key=lambda r: r.get("filesize") or 0, reverse=True)
    raw = fetch(res[0]["url"]).decode("utf-8-sig", errors="replace")
    first = raw.split("\n", 1)[0]
    print("Début du fichier :", first[:600])
    delim = max(";,\t|", key=first.count)
    rows = csv.reader(io.StringIO(raw), delimiter=delim)
    header = next(rows)
    print("Colonnes :", header)
    idx = {k: pick(header, v) for k, v in COLS.items()}
    print("Correspondance :", {k: (header[i] if i is not None else None) for k, i in idx.items()})
    if idx["lat"] is None or idx["lon"] is None:
        sys.exit("Colonnes de coordonnées introuvables : ajuster COLS")
    items, seen, samples, samples2 = [], set(), [], []
    for r in rows:
        g = lambda k: r[idx[k]].strip() if idx[k] is not None and idx[k] < len(r) else ""
        lat, lon = to_float(g("lat")), to_float(g("lon"))
        if lat is None or lon is None:
            continue
        label = norm(g("formation"))
        if re.search(EXCLUDE, label):
            continue
        cat = next((c for rx, c in CATS if re.search(rx, label)), None)
        if not cat:
            continue
        key = (g("nom"), cat, g("formation"))
        if key in seen:
            continue
        seen.add(key)
        raw_cout = g("cout") if idx["cout"] is not None else ""
        if raw_cout and len(samples) < 15 and raw_cout not in samples:
            samples.append(raw_cout)
        cout = parse_cout(raw_cout, g("duree") if idx["duree"] is not None else "")
        if raw_cout and len(samples2) < 12:
            samples2.append((raw_cout[:60], g("duree")[:30], cout))
        items.append({"nom": g("nom"), "ville": g("ville"), "cp": g("cp"), "lat": round(lat, 5), "lon": round(lon, 5),
                      "statut": "Public" if "public" in norm(g("statut")) else "Privé", "cat": cat,
                      "formation": g("formation"), "cout": cout})
    print("Coût, durée, résultat :", samples2)
    print("Exemples de coûts bruts :", [s[:160] for s in samples])
    out = {"sample": False, "source": "ONISEP, Idéo – Actions de formation initiale (licence ODbL), via data.gouv.fr", "items": items}
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("// Généré par scripts/build_data.py\nwindow.ETABS_DATA = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print(len(items), "formations écrites dans", OUT)


if __name__ == "__main__":
    main()
