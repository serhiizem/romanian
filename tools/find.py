"""Find real example sentences (Tatoeba) for words, to put into a lesson.

Usage: python3 tools/find.py [-n 4] [-max 9] word [word…]
       python3 tools/find.py -re "\\bmi-e (foame|sete)\\b"     (regex over the Romanian text)
A word is searched in all its forms known to Wiktionary (casă → casa, case, casele, casei…;
lucra → lucrez, lucrezi, lucrează, …). Shortest sentences first; prints id, RO, EN / RU.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "tools", "cache")


def forms_of(w, lex):
    out = {w}
    n = lex["noun"].get(w)
    if n:
        out |= {x for x in [n.get("pl"), n.get("def"), n.get("defpl"), n.get("gen")] if x}
        if n.get("defpl"):
            out.add(n["defpl"][:-1] + "or")  # -lor
    a = lex["adj"].get(w)
    if a:
        out |= {x for x in a.values() if isinstance(x, str)}
    v = lex["verb"].get(w)
    if v:
        for k in ("pres", "impf", "plup", "subj"):
            for f in v.get(k) or []:
                out.add(f.replace("să ", ""))
        out |= {x for x in [v.get("part"), v.get("ger")] + (v.get("imp") or []) if x}
    return {f.lower() for f in out}


def main(args):
    n, mx, rx = 4, 9, None
    words = []
    it = iter(args)
    for a in it:
        if a == "-n":
            n = int(next(it))
        elif a == "-max":
            mx = int(next(it))
        elif a == "-re":
            rx = re.compile(next(it), re.I)
        else:
            words.append(a)
    rows = [l.rstrip("\n").split("\t") for l in open(os.path.join(CACHE, "tatoeba.tsv"), encoding="utf-8")]
    if rx:
        hits = sorted((r for r in rows if rx.search(r[1])), key=lambda r: len(r[1]))[:n * 5]
        for r in hits:
            print(f"T{r[0]}\t{r[1]}\t| {r[2]} | {r[3]}")
        return
    lex = json.load(open(os.path.join(CACHE, "lexicon.json"), encoding="utf-8"))
    for w in words:
        fs = forms_of(w, lex)
        hits = []
        for r in rows:
            toks = re.findall(r"[a-zăâîșț]+", r[1].lower())
            if fs & set(toks) and len(toks) <= mx:
                hits.append(r)
        hits.sort(key=lambda r: (not r[3], len(r[1])))
        print(f"## {w}  ({len(hits)})")
        for r in hits[:n]:
            print(f"T{r[0]}\t{r[1]}\t| {r[2]} | {r[3]}")


if __name__ == "__main__":
    main(sys.argv[1:])
