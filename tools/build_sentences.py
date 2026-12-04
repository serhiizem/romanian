"""Extract Romanian Tatoeba sentences with English / Russian translations.

Usage: python3 tools/build_sentences.py <tatoeba_dir> [tools/cache/tatoeba.tsv]
tatoeba_dir holds ron_sentences.tsv, eng_sentences.tsv, rus_sentences.tsv,
ron-eng_links.tsv, ron-rus_links.tsv from https://downloads.tatoeba.org/exports/per_language/
Output TSV: id, romanian, english, russian (empty when missing). Cedilla ş/ţ → comma ș/ț.
Tatoeba sentences are written by people (CC BY 2.0 FR) — used for examples and drills.
"""
import os
import sys

FIX = str.maketrans("şţŞŢ", "șțȘȚ")


def load(path):
    out = {}
    for line in open(path, encoding="utf-8"):
        p = line.rstrip("\n").split("\t")
        if len(p) >= 3:
            out[p[0]] = p[2]
    return out


def main(d, dst):
    ron = {k: v.translate(FIX) for k, v in load(os.path.join(d, "ron_sentences.tsv")).items()}
    tr = {}
    for lang in ("eng", "rus"):
        links = {}
        for line in open(os.path.join(d, f"ron-{lang}_links.tsv")):
            a, b = line.split()[:2]
            links.setdefault(a, b)
        need = set(links.values())
        sent = {}
        for line in open(os.path.join(d, f"{lang}_sentences.tsv"), encoding="utf-8"):
            i, _, t = line.rstrip("\n").split("\t", 2)
            if i in need:
                sent[i] = t
        tr[lang] = {a: sent[b] for a, b in links.items() if b in sent}
    n = 0
    with open(dst, "w", encoding="utf-8") as f:
        for i, ro in ron.items():
            en, ru = tr["eng"].get(i, ""), tr["rus"].get(i, "")
            if en or ru:
                f.write(f"{i}\t{ro}\t{en}\t{ru}\n")
                n += 1
    print(n, "sentences with a translation")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "tools/cache/tatoeba.tsv")
