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
}
CATS = [  # (mots-clés dans le libellé de formation) -> clé de FORM
    (["dn made"], "dnm"), (["bts", "brevet de technicien sup"], "bts"), (["but ", "bachelor universitaire"], "but"),
    (["ingenieur"], "ing"), (["infirmier"], "ifsi"), (["travail social", "educateur", "assistant de service social"], "soc"),
    (["master meef", "professorat"], "meef"), (["commerce", "management", "bachelor"], "com"),
    (["licence"], "lic"), (["cap ", "bac pro", "baccalaureat professionnel"], "cap"), (["art", "design"], "art"),
]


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
    items, seen = [], set()
    for r in rows:
        g = lambda k: r[idx[k]].strip() if idx[k] is not None and idx[k] < len(r) else ""
        lat, lon = to_float(g("lat")), to_float(g("lon"))
        if lat is None or lon is None:
            continue
        label = norm(g("formation") + " " + g("type"))
        cat = next((c for kws, c in CATS if any(k in label + " " for k in kws)), None)
        if not cat:
            continue
        key = (g("nom"), cat, g("formation"))
        if key in seen:
            continue
        seen.add(key)
        cout = to_float("".join(ch for ch in g("cout") if ch.isdigit() or ch in ",.")) if idx["cout"] is not None else None
        items.append({"nom": g("nom"), "ville": g("ville"), "cp": g("cp"), "lat": round(lat, 5), "lon": round(lon, 5),
                      "statut": "Public" if "public" in norm(g("statut")) else "Privé", "cat": cat,
                      "formation": g("formation"), "cout": int(cout) if cout else None})
    out = {"sample": False, "source": "ONISEP, Idéo – Actions de formation initiale (licence ODbL), via data.gouv.fr", "items": items}
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("// Généré par scripts/build_data.py\nwindow.ETABS_DATA = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print(len(items), "formations écrites dans", OUT)


if __name__ == "__main__":
    main()
