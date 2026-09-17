#!/usr/bin/env python3
"""Fordított JSON-fájlok ellenőrzése az eredetihez képest.

Használat:
    python3 forditas/ellenoriz.py forditas/pelda/eredeti.json forditas/pelda/magyar.json

Amit megnéz:
  - ugyanazok a kulcsok szerepelnek-e mindkettőben,
  - megmaradtak-e a placeholderek ({0}, {name}, %s, %d, $item, [count]),
  - maradt-e lefordítatlan (az eredetivel szó szerint egyező) érték,
  - feltűnően hosszabb-e a magyar szöveg (kifolyhat a felületről).
"""

import json
import re
import sys
from collections import Counter

PLACEHOLDER = re.compile(r"\{[^{}]*\}|%[sdif]|\$[A-Za-z_]\w*|\[[A-Za-z_]\w*\]")


def strings(obj, prefix=""):
    """Lapos kulcs -> szöveg szótár beágyazott JSON-ból is."""
    out = {}
    if isinstance(obj, dict):
        items = obj.items()
    elif isinstance(obj, list):
        items = ((str(i), v) for i, v in enumerate(obj))
    else:
        return {prefix: obj} if isinstance(obj, str) else {}
    for key, value in items:
        out.update(strings(value, f"{prefix}.{key}" if prefix else str(key)))
    return out


def main(src_path, dst_path):
    with open(src_path, encoding="utf-8") as fh:
        src = strings(json.load(fh))
    with open(dst_path, encoding="utf-8") as fh:
        dst = strings(json.load(fh))

    problems = []

    for key in src:
        if key not in dst:
            problems.append(f"hiányzó kulcs a fordításban: {key}")
    for key in dst:
        if key not in src:
            problems.append(f"nem létező kulcs a fordításban: {key}")

    for key in src:
        if key not in dst:
            continue
        original, translated = src[key], dst[key]
        before = Counter(PLACEHOLDER.findall(original))
        after = Counter(PLACEHOLDER.findall(translated))
        if before != after:
            lost = sorted((before - after).elements())
            extra = sorted((after - before).elements())
            detail = []
            if lost:
                detail.append(f"eltűnt: {', '.join(lost)}")
            if extra:
                detail.append(f"felesleges: {', '.join(extra)}")
            problems.append(f"placeholder eltérés ({key}): {'; '.join(detail)}")
        if original.count("\n") != translated.count("\n"):
            problems.append(f"más a sortörések száma: {key}")
        if original.strip() and original == translated:
            problems.append(f"lefordítatlan: {key} = {original!r}")
        elif (
            original.strip()
            and len(translated) - len(original) > 8
            and len(translated) > len(original) * 1.5
        ):
            problems.append(
                f"jóval hosszabb a magyar ({key}): "
                f"{len(original)} -> {len(translated)} karakter"
            )

    print(f"{len(src)} eredeti string, {len(dst)} fordított string")
    for problem in problems:
        print(f"  ! {problem}")
    if not problems:
        print("  Nincs észlelt probléma.")
    return 1 if problems else 0


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(2)
    sys.exit(main(sys.argv[1], sys.argv[2]))
