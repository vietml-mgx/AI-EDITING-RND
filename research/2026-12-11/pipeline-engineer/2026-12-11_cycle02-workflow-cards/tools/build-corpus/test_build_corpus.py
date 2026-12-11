# -*- coding: utf-8 -*-
r"""
test_build_corpus.py — self-test cho build_corpus.py (không đụng file thật của lab).

Tạo fixture trong thư mục tạm (tempfile), chạy build(), so mã lỗi mong đợi.
Usage: & $py test_build_corpus.py   → in PASS/FAIL từng test, exit 1 nếu có FAIL.
Dependencies: như build_corpus.py.
"""
import json, os, sys, tempfile, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_corpus as bc

GOOD = """---
id: workflow.good-card
title: "Good"
category: workflow
lab: PIPELINE ENGINEER
version: 1
date: 2026-12-11
software: [ffmpeg-8.1]
difficulty: beginner
evidence_level: L3
rule_type: universal
tags: [test]
applies_to: [any]
inputs: [video]
outputs: [csv]
related: [workflow.bad-card]
sources:
  - {url: "https://ffmpeg.org/ffmpeg-filters.html", title: "FFmpeg filters", accessed: 2026-12-11, supports: "scdet"}
---
# Good
## 1. Tóm tắt 1 câu
Một câu tóm tắt đủ dài để qua kiểm.
## 2. when_to_use
Khi có video dài hơn 10 s.
## 3. when_not_to_use
Khi video ngắn hơn 1 s.
## 4. parameters
| a | b |
|---|---|
| 1 | 2 |
## 5. steps
1. Chạy lệnh số một.
## 6. qc_checks
- Sai số dưới 1 frame.
## 7. failure_modes
- Lỗi A → sửa B ở đây.
## 8. examples
1. Tình huống một → quyết định.
2. Tình huống hai → quyết định.
## 9. observed_vs_inferred
Quan sát: đã đo 2026-12-11.
"""

BAD = """---
id: workflow.bad-card
title: "Bad"
category: workflow
lab: PIPELINE ENGINEER
version: 1
date: 2026-12-11
software: ffmpeg
difficulty: expert
evidence_level: L1-L2
rule_type: universal
tags: [test]
applies_to: [any]
inputs: [video]
outputs: [csv]
sources:
  - {url: "https://example.com", title: "x"}
---
## 1. Tóm tắt 1 câu
Cắt cho mượt và đẹp là xong việc rồi.
## 3. when_not_to_use
Không bao giờ dùng cái này nhé.
## 2. when_to_use
Luôn luôn dùng cái này nhé bạn.
"""

BROKEN_YAML = """---
id: workflow.broken
sources:
  - {url: "https://x", supports: "nói "Hi" rồi"}
---
## 1. Tóm tắt 1 câu
x
"""


def mk(root):
    sub = os.path.join(root, "lab-a", "research", "2026-12-11_cycle02-test")
    os.makedirs(os.path.join(sub, "cards"))
    open(os.path.join(sub, "README.md"), "w", encoding="utf-8").write("---\nstatus: submitted\n---\n# r\n")
    open(os.path.join(sub, "cards", "workflow.good-card.md"), "w", encoding="utf-8").write(GOOD)
    open(os.path.join(sub, "cards", "workflow.bad-card.md"), "w", encoding="utf-8").write(BAD)
    open(os.path.join(sub, "cards", "workflow.broken.md"), "w", encoding="utf-8").write(BROKEN_YAML)
    open(os.path.join(sub, "rules.yaml"), "w", encoding="utf-8").write(
        "- {id: r1, value: 0.35, unit: s, rule_type: owner-preference, evidence_level: L1, source: x, card: workflow.good-card}\n"
        "- {id: r1, value: 1, unit: s, rule_type: owner-preference, evidence_level: L9, source: x, card: workflow.nope}\n")
    open(os.path.join(sub, "examples.jsonl"), "w", encoding="utf-8").write(
        json.dumps({"id": "e1", "card": "workflow.good-card", "situation": "s", "decision": "d", "reason": "r", "evidence_level": "L1", "hypothetical": True}) + "\n"
        + "{not json}\n"
        + json.dumps({"id": "e2", "card": "workflow.missing", "situation": "s", "decision": "d", "reason": "r", "evidence_level": "L1"}) + "\n")
    # second lab duplicates an id
    sub2 = os.path.join(root, "lab-b", "research", "2026-12-11_cycle02-test2")
    os.makedirs(os.path.join(sub2, "cards"))
    open(os.path.join(sub2, "cards", "workflow.good-card.md"), "w", encoding="utf-8").write(GOOD)
    return sub


def main():
    tmp = tempfile.mkdtemp(prefix="corpus-test-")
    results = []
    try:
        mk(tmp)
        out = os.path.join(tmp, "_out")
        summary, issues, cards = bc.build(tmp, "2026-12-11_cycle02-*", out)
        codes = {}
        for i in issues.items:
            codes.setdefault((os.path.basename(i["file"]), i["code"]), 0)
            codes[(os.path.basename(i["file"]), i["code"])] += 1
        def has(f, c):
            return (f, c) in codes
        T = [
            ("T1 good card has no ERROR (except dup id)", all(not (i["file"].endswith("workflow.good-card.md") and i["level"] == "ERROR" and i["code"] != "E-DUP-ID") for i in issues.items)),
            ("T2 duplicate id across labs", has("workflow.good-card.md", "E-DUP-ID")),
            ("T3 invalid evidence L1-L2", has("workflow.bad-card.md", "E-EVIDENCE")),
            ("T4 invalid difficulty", has("workflow.bad-card.md", "E-DIFFICULTY")),
            ("T5 software not list", has("workflow.bad-card.md", "E-NOT-LIST")),
            ("T6 missing key related", has("workflow.bad-card.md", "E-MISSING-KEY")),
            ("T7 source without accessed", has("workflow.bad-card.md", "E-SOURCE-ACCESSED")),
            ("T8 missing sections", has("workflow.bad-card.md", "E-MISSING-SECTION")),
            ("T9 section order", has("workflow.bad-card.md", "E-SECTION-ORDER")),
            ("T10 vague words warn", has("workflow.bad-card.md", "W-VAGUE-WORDS")),
            ("T11 broken YAML reported once, no key cascade", has("workflow.broken.md", "E-YAML") and not has("workflow.broken.md", "E-MISSING-KEY")),
            ("T12 rule -> missing card", has("rules.yaml", "E-RULE-CARD")),
            ("T13 rule dup id", has("rules.yaml", "E-RULE-DUP")),
            ("T14 rule bad evidence", has("rules.yaml", "E-RULE-EVIDENCE")),
            ("T15 example bad json line", has("examples.jsonl", "E-EX-JSON")),
            ("T16 example -> missing card", has("examples.jsonl", "E-EX-CARD")),
            ("T17 example without hypothetical warns", has("examples.jsonl", "W-EX-HYPO-MISSING")),
            ("T18 outputs written", all(os.path.isfile(os.path.join(out, f)) for f in ["cards-index.json", "cards.all.jsonl", "rules.all.yaml", "examples.all.jsonl", "validation-report.md", "validation.json"])),
            ("T19 cards-index valid flags", sum(1 for c in json.load(open(os.path.join(out, "cards-index.json"), encoding="utf-8"))["cards"] if c["valid"]) == 0),
            ("T20 dry-run writes nothing", (lambda o: (bc.build(tmp, "2026-12-11_cycle02-*", o, dry_run=True), not os.path.exists(o))[1])(os.path.join(tmp, "_dry"))),
            ("T21 lab files unchanged (no write outside out)", sorted(os.listdir(os.path.join(tmp, "lab-a", "research", "2026-12-11_cycle02-test"))) == ["README.md", "cards", "examples.jsonl", "rules.yaml"]),
        ]
        for name, ok in T:
            results.append(ok)
            print(("PASS " if ok else "FAIL ") + name)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    print(f"{sum(results)}/{len(results)} PASS")
    return 0 if all(results) else 1


if __name__ == "__main__":
    sys.exit(main())
