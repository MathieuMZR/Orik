#!/usr/bin/env python3
"""Télécharge les fiches métiers ONISEP (Idéo-Fiches métiers, XML, licence ODbL) depuis
data.gouv.fr. Première exécution exploratoire : affiche la structure, enregistre un extrait
(web/data/_extrait_fiches.json) et une liste brute des métiers (web/data/metiers_onisep.js)."""
import collections, io, json, re, sys, urllib.request, zipfile
import xml.etree.ElementTree as ET

DATASET = "ideo-fiches-metiers"


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "appfutur-data-build"})
    return urllib.request.urlopen(req, timeout=600).read()


def flat(el, prefix="", out=None):
    out = {} if out is None else out
    for ch in el:
        p = prefix + "/" + ch.tag
        if len(ch):
            flat(ch, p, out)
        else:
            txt = (ch.text or "").strip()
            if txt:
                out.setdefault(p, [])
                out[p].append(txt)
        for k, v in ch.attrib.items():
            if v.strip():
                out.setdefault(p + "@" + k, []).append(v.strip())
    return out


def main():
    meta = json.loads(fetch(f"https://www.data.gouv.fr/api/1/datasets/{DATASET}/"))
    res = meta["resources"]
    print("Ressources :", [(r["title"], r.get("format"), r.get("filesize"), r["url"]) for r in res])
    cands = [r for r in res if (r.get("format") or "").lower() in ("xml", "zip")]
    if not cands:
        sys.exit("Aucun XML/zip trouvé")
    cands.sort(key=lambda r: r.get("filesize") or 0, reverse=True)
    raw = fetch(cands[0]["url"])
    print("Fichier choisi :", cands[0]["title"], len(raw), "octets")
    if raw[:2] == b"PK":
        z = zipfile.ZipFile(io.BytesIO(raw))
        names = [n for n in z.namelist() if n.lower().endswith(".xml")]
        print("XML dans le zip :", names)
        raw = z.read(names[0])
    root = ET.fromstring(raw)
    counts = collections.Counter(ch.tag for ch in root)
    print("Enfants de la racine :", root.tag, counts.most_common(5))
    tag = counts.most_common(1)[0][0]
    fiches = [ch for ch in root if ch.tag == tag]
    paths = collections.Counter()
    flats = []
    for f in fiches:
        d = flat(f)
        flats.append(d)
        paths.update(d.keys())
    print(len(fiches), "fiches ; chemins les plus fréquents :")
    for p, n in paths.most_common(80):
        print(n, p)
    sample = [{k: [s[:300] for s in v[:4]] for k, v in d.items()} for d in flats[:3]]
    json.dump(sample, open("web/data/_extrait_fiches.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    def pick(d, *keys):
        for p, v in d.items():
            low = p.lower()
            if any(k in low for k in keys):
                return v[0]
        return ""

    items = []
    for d in flats:
        nom = pick(d, "/nom_metier", "/libelle", "/nom")
        if not nom:
            continue
        items.append({"nom": nom, "accroche": pick(d, "accroche")[:300], "description": pick(d, "description")[:700],
                      "niveau": pick(d, "niveau")[:120], "formation": pick(d, "formation_min", "formation")[:300]})
    open("web/data/metiers_onisep.js", "w", encoding="utf-8").write(
        "// Généré par scripts/build_metiers.py (ONISEP, ODbL)\nwindow.METIERS_ONISEP = " + json.dumps(items, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print(len(items), "métiers écrits")


if __name__ == "__main__":
    main()
