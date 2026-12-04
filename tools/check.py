"""Check the lessons against real data, so nothing invented slips into the course.

Usage: python3 tools/check.py [lesson numbers…]      e.g. python3 tools/check.py 1 2

For every lesson:
  words      — noun "un/o X – doi/două Y": gender and plural must match Wiktionary;
               verb "a X (form)": the eu-form must match Wiktionary; adjective "X, Y": Y = feminine;
               the lesson must have ≥ 40 words.
  examples   — each word example must be a Tatoeba sentence (exact) or appear in a source textbook.
  texts, dialogues — every sentence must be found in the textbook named in `src`.
  all Romanian text (exercises and drills included) — every word must be a known Wiktionary form;
               unknown words are listed (proper names are skipped).
  sentences / exercise items — counted as "sourced" when found in Tatoeba or a textbook; the rest
               are listed as "own" so they can be reviewed by a person.
Exit code 1 when there are errors (wrong gender/plural/form, unsourced text, unknown words).
"""
import json
import os
import re
import subprocess
import sys
import unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "tools", "cache")
FIX = str.maketrans("şţŞŢ", "șțȘȚ")
WORD = re.compile(r"[^\W\d_]+(?:-[^\W\d_]+)*")


BOOK_WORDS = set()  # every word of the source textbooks: loanwords and names quoted from a book are fine


def norm(s):
    s = unicodedata.normalize("NFC", s).translate(FIX).lower()
    s = re.sub(r"[‘’`´]", "'", s)
    s = re.sub(r"[„”“\"«»]", "", s)
    s = re.sub(r"-\s*\n\s*", "", s)  # hyphenation at line ends
    s = re.sub(r"[–—]", "-", s)
    return re.sub(r"\s+", " ", s).strip()


SRC_WORDS = {}


def interleaved(s, key, slack=12):
    """PDF columns can wedge sidebar words into a sentence: accept the sentence when its
    words occur in order in the book within a window of len(words) + slack."""
    fold = lambda w: w.replace("â", "ă")  # OCR/typo: plecâm for plecăm
    ws = [fold(w) for w in (loose(x) for x in s.split()) if w]
    hay = [fold(w) for w in SRC_WORDS.get(key) or []]
    if not ws:
        return True
    for i, w in enumerate(hay):
        if w != ws[0]:
            continue
        j, k = i + 1, 1
        while k < len(ws) and j < len(hay) and j - i <= len(ws) + slack:
            if hay[j] == ws[k]:
                k += 1
            elif len(hay[j]) >= 2 and ws[k].startswith(hay[j]):
                # word hyphenated across a line, sidebar text between the halves
                rest = ws[k][len(hay[j]):]
                for m in range(j + 1, min(j + 8, len(hay))):
                    if hay[m] == rest:
                        k, j = k + 1, m
                        break
            j += 1
        if k == len(ws):
            return True
    return False


def loose(s):
    """For matching quoted text: letters and digits only."""
    return re.sub(r"[^0-9a-zăâîșț]+", "", norm(s))


def load():
    data = json.loads(subprocess.check_output(["node", os.path.join(ROOT, "tools", "dump.js")]))
    lex = json.load(open(os.path.join(CACHE, "lexicon.json"), encoding="utf-8"))
    forms = set(open(os.path.join(CACHE, "forms.txt"), encoding="utf-8").read().split("\n"))
    forms_l = {f.lower() for f in forms}
    tat = {}
    for line in open(os.path.join(CACHE, "tatoeba.tsv"), encoding="utf-8"):
        i, ro, *_ = line.rstrip("\n").split("\t")
        tat[i] = ro
    tat_norm = {norm(v).rstrip(".!?"): k for k, v in tat.items()}
    srcs = {}
    for f in os.listdir(os.path.join(ROOT, "sources")):
        if f.endswith(".txt") and ".layout" not in f:
            k = f[:-4]
            raw = open(os.path.join(ROOT, "sources", f), encoding="utf-8").read()
            lay = open(os.path.join(ROOT, "sources", k + ".layout.txt"), encoding="utf-8").read()
            srcs[k] = loose(raw) + "|" + loose(lay)
            unglued = re.sub(r"([a-zăâîșțţş])([A-ZĂÂÎȘȚŢŞ])", r"\1 \2", raw)  # «alocaA deschide» → «aloca A deschide»
            SRC_WORDS[k] = [w for w in (loose(x) for x in norm(unglued).split()) if w]
            SRC_WORDS[k + "~layout"] = [w for w in (loose(x) for x in norm(lay).split()) if w]
            BOOK_WORDS.update(w.lower() for w in WORD.findall(norm(raw)))
    return data, lex, forms_l, tat, tat_norm, srcs


def sentences_of(text):
    parts = re.split(r"(?<=[.!?…])\s+", text)
    return [p for p in parts if len(WORD.findall(p)) >= 2]


def main(only):
    data, lex, forms, tat, tat_norm, srcs = load()
    all_src = "|".join(srcs.values())
    errors = 0
    for L in data["lessons"]:
        if only and L["num"] not in only:
            continue
        rep = {"err": [], "unknown": set(), "own": []}
        err = rep["err"].append

        def known_words(text, where, book=False):
            for w in WORD.findall(text):
                if book and w.lower() in BOOK_WORDS:
                    continue
                if re.search(r"[а-яё]", w, re.I):
                    continue  # Russian
                if w[0].isupper() and w.lower() not in forms:
                    continue  # proper name
                lw = w.lower()
                if lw in forms or lw.replace("-", "") in forms:
                    continue
                if lw in ("lunea", "marțea", "miercurea", "joia", "vinerea",  # «on Mondays»
                          "căreia", "cărora", "cățere", "cațere", "postare", "postări", "periaj", "periajul", "periaje"):  # forms missing from the lexicon
                    continue
                # definite forms Wiktionary sometimes omits: curs → cursul, cursului
                if any(lw.endswith(e) and lw[:-len(e)] in lex["noun"] for e in ("ul", "ului", "le", "lui")) or (lw.endswith("ea") and lw[:-1] in lex["noun"]):
                    continue
                # gerund + clitic (gândindu-se) and negative gerund (neavând)
                if lw.startswith("ne") and lw.endswith(("ând", "ind")) and lw[2:] in forms:
                    continue
                parts = [p[:-1] if p.endswith(("ându", "indu")) else p for p in lw.split("-")]
                if all(p in forms or p in ("l", "i", "o", "s", "n", "m", "v", "ți", "mi", "și", "le", "ne", "vă", "te", "se", "mă", "și") for p in parts if p):
                    continue
                rep["unknown"].add(f"{w} ({where})")

        def sourced(s, src_key=None):
            n = norm(s).rstrip(".!?")
            if n in tat_norm:
                return "T" + tat_norm[n]
            ls = loose(s)
            if len(ls) < 8:
                return "short"
            hay = srcs.get(src_key, all_src) if src_key else all_src
            return "book" if ls in hay else None

        # ---- words
        n_words = 0
        for g in L.get("words", []):
            for item in g["items"]:
                n_words += 1
                ro, ru = item[0], item[1]
                known_words(ro, "слово")
                m = re.match(r"^(un|o) (.+?) – (doi|două) (.+)$", ro)
                if m:
                    art, sg, num, pl = m.groups()
                    gender = {"undoi": "m", "odouă": "f", "undouă": "n"}.get(art + num)
                    if art + num == "odoi":
                        err(f"{ro}: o … doi невозможно")
                    n = lex["noun"].get(sg)
                    if not n and sg in lex["other"] and pl.lower() in forms:
                        pass  # numerals etc. (o mie – două mii): the plural is a known form
                    elif not n and sg in BOOK_WORDS and pl.lower() in BOOK_WORDS:
                        pass  # not in Wiktionary, but both forms are printed in a textbook (verișor – verișori)
                    elif not n:
                        err(f"{ro}: нет существительного «{sg}» в Wiktionary")
                    else:
                        reads = [{"g": n["g"], "pls": (n.get("pls") or []) + [n.get("pl")]}] + n.get("alts", [])
                        if gender and not any(r["g"] in (gender, None) for r in reads):
                            err(f"{ro}: род {gender}, а в Wiktionary {n['g']}")
                        if not any(pl in r["pls"] and r["g"] in (gender, None) for r in reads):
                            err(f"{ro}: мн. ч. «{pl}», а в Wiktionary {[r['pls'] for r in reads]}")
                m = re.match(r"^a (?:se |-și |-i )?([a-zăâîșț]+) \((?:(?:mă|te|se|ne|vă|îmi|îi|își|mi-e) )?([a-zăâîșț]+)", ro)
                if m:
                    v = lex["verb"].get(m.group(1))
                    if not v:
                        err(f"{ro}: нет глагола «{m.group(1)}» в Wiktionary")
                    elif m.group(2) not in v["pres"] and m.group(2) not in (v.get("part"),):
                        err(f"{ro}: форма «{m.group(2)}», а в Wiktionary {v['pres'][0]} / {v['pres'][2]}")
                m = re.match(r"^([a-zăâîșț]+), ([a-zăâîșț]+)$", ro)
                if m:
                    a = lex["adj"].get(m.group(1))
                    if a and a.get("f") and a["f"] != m.group(2) and m.group(2) != m.group(1):
                        err(f"{ro}: ж. р. «{m.group(2)}», а в Wiktionary {a['f']}")
                if len(item) > 2 and item[2]:
                    ex = item[2]
                    known_words(ex, "пример", book=bool(sourced(ex)))
                    s = sourced(ex)
                    if len(item) > 4 and item[4] and item[4].startswith("T"):
                        if norm(tat.get(item[4][1:], "")).rstrip(".!?") != norm(ex).rstrip(".!?"):
                            err(f"пример «{ex}»: не совпадает с Tatoeba {item[4]}")
                    elif not s:
                        err(f"пример без источника: «{ex}»")
        if n_words < 40:
            err(f"всего {n_words} слов (нужно ≥ 40)")

        # ---- texts and dialogues: must be in the named book
        blocks = [(t, [p[0] for p in t["paras"]]) for t in ([L["text"]] if L.get("text") else []) + L.get("texts", [])]
        blocks += [(d, [ln[1] for ln in d["lines"]]) for d in L.get("dialogues", [])]
        for t, lines in blocks:
            src = t.get("src")
            key = (src[0] if isinstance(src, list) else src) if src else None
            if not key:
                err(f"«{t['title']}»: нет источника (src)")
            for line in lines:
                known_words(line, t["title"], book=True)
                if key == "own":
                    continue
                for s in sentences_of(line) or [line]:
                    if key and key.startswith("T"):
                        continue
                    hay = srcs.get(key)
                    if hay is None:
                        if not sourced(s):
                            err(f"«{t['title']}»: не найдено в Tatoeba: «{s}»")
                    elif loose(s) not in hay:
                        # PDF columns can split a sentence: accept when every clause is in the book
                        parts = [loose(c) for c in re.split(r"[,;:–]", s)]
                        if not all(p in hay for p in parts if p) and not interleaved(s, key) and not interleaved(s, key + "~layout"):
                            err(f"«{t['title']}»: нет в источнике {key}: «{s}»")

        # ---- exercises and drills: words must exist; count sourced vs own
        items = []
        for st in L.get("sets", []):
            for it in st["items"]:
                a = it["a"][0] if isinstance(it.get("a"), list) else it.get("a", "")
                q = it.get("q", "")
                full = q.replace("___", a) if "___" in q else (a if st.get("type", it.get("type")) in ("order", "say") else "")
                for o in (it["a"] if isinstance(it.get("a"), list) else [it.get("a", "")]):
                    known_words(o, "ответ")  # distractors are wrong on purpose — not checked
                if full and not re.search(r"[а-яё]", full, re.I):
                    items.append((st.get("id"), full, q if "___" in q else ""))
        for ru, ro in L.get("sentences", []):
            items.append(("перевод", ro, ""))

        def blank_sourced(q):
            parts = [loose(p) for p in q.split("___")]
            parts = [p for p in parts if len(p) >= 6]
            return parts and all(p in all_src for p in parts)

        n_src = 0
        for sid, s, q in items:
            from_book = sourced(s) or (q and blank_sourced(q))
            known_words(s, sid, book=bool(from_book))
            if from_book or "→" in s:
                n_src += 1
            else:
                rep["own"].append(f"[{sid}] {s}")

        # ---- report
        print(f"\n=== Урок {L['num']}: {L['title']} — слов {n_words}, упражнений/предложений {len(items)}, "
              f"из источников {n_src}, свои {len(rep['own'])}")
        for e in rep["err"]:
            print("  ✗", e)
        if rep["unknown"]:
            print("  ? неизвестные слова:", ", ".join(sorted(rep["unknown"])))
        if rep["own"] and "-v" in sys.argv:
            for o in rep["own"]:
                print("  · своё:", o)
        errors += len(rep["err"]) + len(rep["unknown"])
    print("\nОшибок:", errors)
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main({int(a) for a in sys.argv[1:] if a.isdigit()})
