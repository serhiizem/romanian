"""Build a compact Romanian lexicon from the Wiktionary dump (kaikki.org).

Usage: python3 tools/build_lexicon.py <kaikki-Romanian.jsonl> [tools/cache/lexicon.json]
Download: https://kaikki.org/dictionary/Romanian/kaikki.org-dictionary-Romanian.jsonl (~430 MB)

Output: {"noun": {lemma: {...}}, "verb": {...}, "adj": {...}, "other": {lemma: [pos, ...]}}
  noun: g (m/f/n), pl (indefinite plural), def (definite sg), defpl, gen (definite gen/dat sg), en
  verb: conj (1-4), pres/impf/perf/plup/subj (6 forms each), imp (sg, pl), part, ger, en
  adj:  f, mpl, fpl, en
Used by tools/check.py to verify every lesson word, and by tools/verbs.py for conjugations.
"""
import json
import os
import re
import sys

PERS = [("first-person", "singular"), ("second-person", "singular"), ("third-person", "singular"),
        ("first-person", "plural"), ("second-person", "plural"), ("third-person", "plural")]
TENSES = {"pres": "present", "impf": "imperfect", "perf": "perfect", "plup": "pluperfect"}


def first_table(forms):
    """Wiktionary may hold several tables (lucra: -ez and old form); keep the first."""
    out, started = [], False
    for f in forms:
        tags = f.get("tags", [])
        if "table-tags" in tags:
            if started:
                break
            started = True
            continue
        if started:
            out.append(f)
    return out or forms


def find(forms, *need, exclude=("negative", "colloquial", "archaic", "obsolete", "regional")):
    need = set(need)
    for f in forms:
        tags = set(f.get("tags", []))
        if need <= tags and not tags & set(exclude):
            return f["form"]
    return None


def glosses(d):
    out = []
    for s in d.get("senses", []):
        gl = " ".join(s.get("glosses", [])).lower()
        if ("form-of" in s.get("tags", []) or "alt-of" in s) and not gl.startswith(("female equivalent", "feminine of")):
            continue
        for g in s.get("glosses", [])[:1]:
            if g not in out:
                out.append(g)
    return out[:4]


def verb(d):
    fs = first_table(d.get("forms", []))
    v = {}
    for key, t in TENSES.items():
        row = [find(fs, "indicative", t, *p) for p in PERS]
        if all(row):
            v[key] = row
    subj = [find(fs, "subjunctive", "present", *p) for p in PERS]
    if all(subj):
        v["subj"] = subj
    v["imp"] = [find(fs, "imperative", "second-person", "singular"), find(fs, "imperative", "second-person", "plural")]
    v["part"] = find(fs, "participle", "past")
    v["ger"] = find(fs, "gerund")
    m = re.search(r"(\d)(?:st|nd|rd|th) conjugation", (d.get("head_templates") or [{}])[0].get("expansion", ""))
    v["conj"] = int(m.group(1)) if m else None
    v["tpl"] = next((f["form"] for f in fs if "inflection-template" in f.get("tags", [])),
                    next((f["form"] for f in d.get("forms", []) if "inflection-template" in f.get("tags", [])), ""))
    return v if "pres" in v else None


def noun(d):
    head = (d.get("head_templates") or [{}])[0].get("expansion", "")
    m = re.match(r"\S+(?: \S+)*? (m|f|n)\b", head)
    fs = d.get("forms", [])
    n = {
        "g": m.group(1) if m else None,
        "pl": find(fs, "nominative", "indefinite", "plural") or find(fs, "plural"),
        "def": find(fs, "nominative", "definite", "singular"),
        "defpl": find(fs, "nominative", "definite", "plural"),
        "gen": find(fs, "genitive", "definite", "singular"),
        "pls": [f["form"] for f in fs if f.get("tags") == ["plural"]],
    }
    if "plural only" in head or "pluralia-tantum" in str(d.get("tags", [])):
        n["plonly"] = True
    if "uncountable" in head or "singular only" in head:
        n["sgonly"] = True
    return n


def adj(d):
    fs = d.get("forms", [])
    return {"f": find(fs, "feminine", "singular", exclude=("definite", "genitive", "dative")),
            "mpl": find(fs, "masculine", "plural", exclude=("definite",)),
            "fpl": find(fs, "feminine", "plural", exclude=("definite",))}


def main(src, dst):
    lex = {"noun": {}, "verb": {}, "adj": {}, "other": {}}
    forms = set()
    for line in open(src, encoding="utf-8"):
        d = json.loads(line)
        if d.get("lang_code") != "ro":
            continue
        w, pos = d.get("word"), d.get("pos")
        forms.add(w)
        for f in d.get("forms", []):
            t = f.get("tags", [])
            if "table-tags" in t or "inflection-template" in t or "romanization" in t:
                continue
            for part in f.get("form", "").split():
                forms.add(part)
        g = glosses(d)
        if not g:  # only inflected-form entries
            continue
        if pos == "verb":
            v = verb(d)
            if v and w not in lex["verb"]:
                v["en"] = g
                lex["verb"][w] = v
                continue
        if pos == "noun":
            n = noun(d)
            n["en"] = g
            if w not in lex["noun"]:
                lex["noun"][w] = n
            else:  # homonyms (ceai m. 'tea bush' / ceai n. 'tea'): keep the other readings too
                lex["noun"][w].setdefault("alts", []).append({"g": n["g"], "pls": n.get("pls") or [n.get("pl")]})
            continue
        if pos == "adj" and w not in lex["adj"]:
            a = adj(d)
            a["en"] = g
            lex["adj"][w] = a
            continue
        lex["other"].setdefault(w, [])
        if pos not in lex["other"][w]:
            lex["other"][w].append(pos)
            if len(lex["other"][w]) == 1:
                lex["other"].setdefault("_en", {})[w] = g
    json.dump(lex, open(dst, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(os.path.dirname(dst), "forms.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(sorted(x for x in forms if re.fullmatch(r"[\w'-]+", x))))
    print({k: len(v) for k, v in lex.items()}, len(forms), "word forms")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "tools/cache/lexicon.json")
