# -*- coding: utf-8 -*-
r"""
build_corpus.py — Corpus builder + validator cho thẻ kỹ thuật của 6 lab (CARD_SCHEMA).

PURPOSE
  Quét mọi folder <root>/<lab>/research/<glob>/ (mặc định 2026-12-11_cycle02-*),
  kiểm từng thẻ cards/*.md theo C:/Users/V2-M4/RND-EDITING/_shared/CARD_SCHEMA.md,
  kiểm rules.yaml và examples.jsonl, rồi xuất corpus hợp nhất để train AI editing agent.
  CHỈ ĐỌC file của lab. Chỉ ghi vào thư mục --out.

INPUTS
  --root   thư mục gốc RND-EDITING (mặc định C:/Users/V2-M4/RND-EDITING)
  --glob   mẫu tên folder bài nộp trong research/ (mặc định 2026-12-11_cycle02-*)
  --out    thư mục xuất (mặc định <root>/_staging/corpus)
  --dry-run  chỉ kiểm + in tóm tắt, không ghi file
  --strict   exit code 1 nếu có ERROR (mặc định luôn 0 để không chặn pipeline)

OUTPUTS (trong --out)
  cards-index.json      danh sách thẻ: frontmatter + path + sha256 + tóm tắt 1 câu + mục có/thiếu + lỗi
  cards.all.jsonl       mỗi dòng một thẻ (frontmatter + nội dung 9 mục) — dễ nạp cho train/RAG
  rules.all.yaml        hợp nhất rules.yaml của mọi lab (+ _lab, _origin, _card_exists)
  examples.all.jsonl    hợp nhất examples.jsonl (+ _lab, _origin, _card_exists)
  validation-report.md  lỗi/cảnh báo theo lab → file
  validation.json       cùng nội dung dạng máy đọc

DEPENDENCIES
  Python 3.12.16 portable: D:/EDITOR-THOIDAIMOI/04_CAI-DAT/tools/python/cpython-3.12.16-windows-x86_64-none/python.exe
  PyYAML 6.0.x (có sẵn trong python portable và venv-vision; venv-vision = 6.0.3). Không cần mạng.

USAGE (PowerShell)
  $env:PYTHONIOENCODING='utf-8'
  $py = 'D:\EDITOR-THOIDAIMOI\04_CAI-DAT\tools\python\cpython-3.12.16-windows-x86_64-none\python.exe'
  & $py build_corpus.py                 # chạy thật, ghi _staging/corpus
  & $py build_corpus.py --dry-run       # chỉ kiểm
  & $py test_build_corpus.py            # test bằng fixture

KNOWN LIMITATIONS
  - Nhận diện mục theo tiêu đề "## N. <key>" (hoặc tiêu đề chứa key/tiếng Việt tương đương). Tiêu đề lạ → báo thiếu mục.
  - Không kiểm nội dung đúng/sai; chỉ kiểm cấu trúc + heuristic (từ mơ hồ, thiếu bảng tham số, số ví dụ).
  - "related" trỏ tới thẻ ngoài phạm vi --glob → WARN (không phải lỗi).
  - Ngày YAML không có nháy được PyYAML đọc thành date; xuất ra chuỗi ISO.
"""
import argparse
import datetime as dt
import glob
import hashlib
import json
import os
import re
import sys

try:
    import yaml
except ImportError:  # pragma: no cover
    sys.stderr.write("PyYAML missing. Use the portable python listed in the header.\n")
    sys.exit(2)

REQUIRED_KEYS = ["id", "title", "category", "lab", "version", "date", "software", "difficulty",
                 "evidence_level", "rule_type", "tags", "applies_to", "inputs", "outputs", "related", "sources"]
LIST_KEYS = ["software", "tags", "applies_to", "inputs", "outputs", "related", "sources"]
CATEGORIES = {"typography", "motion", "cut", "story", "sound", "workflow", "trend"}
DIFFICULTY = {"beginner", "intermediate", "advanced"}
EVIDENCE = {"L0", "L1", "L2", "L3", "L4"}
RULE_TYPES = {"universal", "owner-preference", "genre-convention", "creator-specific"}
SECTIONS = ["summary", "when_to_use", "when_not_to_use", "parameters", "steps",
            "qc_checks", "failure_modes", "examples", "observed_vs_inferred"]
RULE_KEYS = ["id", "value", "unit", "rule_type", "evidence_level", "source", "card"]
EXAMPLE_KEYS = ["id", "card", "situation", "decision", "reason", "evidence_level"]
SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
# Từ mơ hồ CARD_SCHEMA cấm ("Không có văn hoa") — chỉ cảnh báo vì có thể là trích dẫn.
VAGUE_RE = re.compile(r"(?<![\w])(mượt|đẹp|gọn gàng|smooth(?:ly)?|clean|punchy|snappy|nice|beautiful)(?![\w])", re.I)


def to_jsonable(o):
    if isinstance(o, (dt.date, dt.datetime)):
        return o.isoformat()
    if isinstance(o, dict):
        return {str(k): to_jsonable(v) for k, v in o.items()}
    if isinstance(o, (list, tuple)):
        return [to_jsonable(v) for v in o]
    return o


def classify_heading(text):
    t = text.strip().lower()
    t = re.sub(r"^\d+\s*[.)]\s*", "", t)
    if re.search(r"when_not_to_use|when not to use|khi không (nên )?dùng", t):
        return "when_not_to_use"
    if re.search(r"when_to_use|when to use|khi (nên )?dùng", t):
        return "when_to_use"
    if re.search(r"tóm tắt|summary|tl;dr", t):
        return "summary"
    if re.search(r"parameters|tham số", t):
        return "parameters"
    if re.search(r"^steps|các bước", t):
        return "steps"
    if re.search(r"qc_checks|^qc|kiểm tra chất lượng", t):
        return "qc_checks"
    if re.search(r"failure_modes|failure modes|lỗi hay gặp", t):
        return "failure_modes"
    if re.search(r"^examples|ví dụ", t):
        return "examples"
    if re.search(r"observed_vs_inferred|observed vs|quan sát", t):
        return "observed_vs_inferred"
    return None


def split_frontmatter(text):
    text = text.lstrip("\ufeff")
    if not text.startswith("---"):
        return None, text
    m = re.match(r"^---[ \t]*\r?\n(.*?)\r?\n---[ \t]*(?:\r?\n|$)", text, re.S)
    if not m:
        return None, text
    return m.group(1), text[m.end():]


def parse_sections(body):
    """Ordered list of (key|None, heading, content) for level-2 '## ' headings (ignores fenced code)."""
    out, cur, buf, fence = [], None, [], False
    for line in body.splitlines():
        if line.strip().startswith("```"):
            fence = not fence
        m = None if fence else re.match(r"^##\s+(.*)$", line)
        if m:
            if cur is not None:
                out.append((cur[0], cur[1], "\n".join(buf).strip()))
            cur = (classify_heading(m.group(1)), m.group(1).strip())
            buf = []
        elif cur is not None:
            buf.append(line)
    if cur is not None:
        out.append((cur[0], cur[1], "\n".join(buf).strip()))
    return out


def count_examples(content):
    n = len(re.findall(r"^\s*(?:\d+[.)]|[-*])\s+\S", content, re.M))
    if n == 0:
        n = max(0, len(re.findall(r"^\|", content, re.M)) - 2)
    return n


class Issues:
    def __init__(self):
        self.items = []

    def add(self, level, lab, file, code, msg):
        self.items.append({"level": level, "lab": lab, "file": file, "code": code, "msg": msg})


def is_date(v):
    if isinstance(v, (dt.date, dt.datetime)):
        return True
    try:
        dt.date.fromisoformat(str(v))
        return True
    except ValueError:
        return False


def check_card(path, lab, issues, rel):
    raw = open(path, "rb").read()
    try:
        text = raw.decode("utf-8")
    except UnicodeDecodeError:
        issues.add("ERROR", lab, rel, "E-ENCODING", "File không phải UTF-8")
        text = raw.decode("utf-8", "replace")
    fm_text, body = split_frontmatter(text)
    rec = {"path": path, "lab_folder": lab, "file": os.path.basename(path), "sha256": hashlib.sha256(raw).hexdigest(),
           "valid": True, "errors": 0, "warnings": 0}
    fm = {}
    if fm_text is None:
        issues.add("ERROR", lab, rel, "E-NO-FRONTMATTER", "Không có frontmatter YAML giữa hai dòng ---")
    else:
        try:
            fm = yaml.safe_load(fm_text) or {}
            if not isinstance(fm, dict):
                issues.add("ERROR", lab, rel, "E-FRONTMATTER-TYPE", "Frontmatter không phải mapping")
                fm = {}
        except yaml.YAMLError as e:
            issues.add("ERROR", lab, rel, "E-YAML", "YAML lỗi (các khoá không kiểm được cho tới khi sửa): " + str(e).replace("\n", " ")[:300])
            fm = None
    yaml_broken = fm is None
    if yaml_broken:
        fm = {}
    for k in ([] if yaml_broken else REQUIRED_KEYS):
        if k not in fm:
            issues.add("ERROR", lab, rel, "E-MISSING-KEY", f"Thiếu khoá frontmatter `{k}`")
        elif fm[k] in (None, "", []) and k != "related":
            issues.add("ERROR", lab, rel, "E-EMPTY-KEY", f"Khoá `{k}` rỗng")
    for k in LIST_KEYS:
        if k in fm and fm[k] is not None and not isinstance(fm[k], list):
            issues.add("ERROR", lab, rel, "E-NOT-LIST", f"`{k}` phải là list")
    cat = fm.get("category")
    if cat is not None and cat not in CATEGORIES:
        issues.add("ERROR", lab, rel, "E-CATEGORY", f"category `{cat}` không thuộc {sorted(CATEGORIES)}")
    if fm.get("difficulty") is not None and fm.get("difficulty") not in DIFFICULTY:
        issues.add("ERROR", lab, rel, "E-DIFFICULTY", f"difficulty `{fm.get('difficulty')}` không hợp lệ")
    ev = fm.get("evidence_level")
    if ev is not None and str(ev) not in EVIDENCE:
        issues.add("ERROR", lab, rel, "E-EVIDENCE", f"evidence_level `{ev}` phải là đúng một giá trị L0..L4")
    if fm.get("rule_type") is not None and fm.get("rule_type") not in RULE_TYPES:
        issues.add("ERROR", lab, rel, "E-RULE-TYPE", f"rule_type `{fm.get('rule_type')}` không thuộc {sorted(RULE_TYPES)}")
    if fm.get("date") is not None and not is_date(fm.get("date")):
        issues.add("ERROR", lab, rel, "E-DATE", f"date `{fm.get('date')}` không phải YYYY-MM-DD")
    if "version" in fm and not isinstance(fm.get("version"), int):
        issues.add("WARN", lab, rel, "W-VERSION", "version nên là số nguyên")
    stem = os.path.basename(path)[:-3]
    m = re.match(r"^([a-z]+)\.(.+)$", stem)
    if not m:
        issues.add("ERROR", lab, rel, "E-FILENAME", "Tên file phải là <category>.<slug>.md")
    else:
        if m.group(1) not in CATEGORIES:
            issues.add("ERROR", lab, rel, "E-FILENAME-CAT", f"Tiền tố tên file `{m.group(1)}` không phải category hợp lệ")
        if not SLUG_RE.match(m.group(2)):
            issues.add("ERROR", lab, rel, "E-SLUG", f"slug `{m.group(2)}` phải chữ thường + gạch nối")
        if cat and m.group(1) != cat:
            issues.add("ERROR", lab, rel, "E-FILENAME-CAT-MISMATCH", f"Tiền tố file `{m.group(1)}` ≠ category `{cat}`")
    cid = fm.get("id")
    if cid is not None and str(cid) != stem:
        issues.add("WARN", lab, rel, "W-ID-FILENAME", f"id `{cid}` khác tên file `{stem}`")
    srcs = fm.get("sources") if isinstance(fm.get("sources"), list) else []
    for i, s in enumerate(srcs):
        if not isinstance(s, dict):
            issues.add("ERROR", lab, rel, "E-SOURCE-TYPE", f"sources[{i}] phải là mapping {{url, title, accessed, supports}}")
            continue
        url = str(s.get("url") or "")
        if not url:
            issues.add("ERROR", lab, rel, "E-SOURCE-URL", f"sources[{i}] thiếu url")
        elif not re.match(r"^(https?://|file:|[A-Za-z]:[\\/]|internal:|owner:|local:)", url):
            issues.add("WARN", lab, rel, "W-SOURCE-URL", f"sources[{i}].url `{url[:80]}` không phải http(s) hay đường dẫn tuyệt đối")
        acc = s.get("accessed")
        if not acc:
            issues.add("ERROR", lab, rel, "E-SOURCE-ACCESSED", f"sources[{i}] thiếu accessed")
        elif not is_date(acc):
            issues.add("ERROR", lab, rel, "E-SOURCE-ACCESSED", f"sources[{i}].accessed `{acc}` không phải YYYY-MM-DD")
        if not s.get("supports"):
            issues.add("WARN", lab, rel, "W-SOURCE-SUPPORTS", f"sources[{i}] thiếu `supports`")
    secs = parse_sections(body)
    keys_found = [k for k, _, _ in secs if k]
    sec_content = {}
    for k, h, c in secs:
        if k and k not in sec_content:
            sec_content[k] = c
    for k in SECTIONS:
        if k not in sec_content:
            issues.add("ERROR", lab, rel, "E-MISSING-SECTION", f"Thiếu mục `{k}`")
        elif len(re.sub(r"\s", "", sec_content[k])) < 10:
            issues.add("ERROR", lab, rel, "E-EMPTY-SECTION", f"Mục `{k}` rỗng/quá ngắn")
    order = [SECTIONS.index(k) for k in dict.fromkeys(keys_found)]
    if order != sorted(order):
        issues.add("ERROR", lab, rel, "E-SECTION-ORDER", "9 mục không đúng thứ tự CARD_SCHEMA")
    for k in sorted(set(k for k in keys_found if keys_found.count(k) > 1)):
        issues.add("WARN", lab, rel, "W-DUP-SECTION", f"Mục `{k}` xuất hiện nhiều lần")
    for k, h, c in secs:
        if k is None:
            issues.add("WARN", lab, rel, "W-UNKNOWN-SECTION", f"Tiêu đề lạ `## {h[:60]}` (không thuộc 9 mục)")
    if "parameters" in sec_content and "|" not in sec_content["parameters"]:
        issues.add("WARN", lab, rel, "W-PARAM-TABLE", "Mục parameters không có bảng")
    if "examples" in sec_content:
        n = count_examples(sec_content["examples"])
        if n < 2 or n > 5:
            issues.add("WARN", lab, rel, "W-EXAMPLE-COUNT", f"examples có ~{n} mục (CARD_SCHEMA: 2–5)")
    vague = sorted(set(w.lower() for w in VAGUE_RE.findall(body)))
    if vague:
        issues.add("WARN", lab, rel, "W-VAGUE-WORDS", "Từ mơ hồ (thay bằng số/điều kiện nếu không phải trích dẫn): " + ", ".join(vague))
    summary = re.sub(r"\s+", " ", sec_content.get("summary", "")).strip()
    rec.update({"frontmatter": to_jsonable(fm), "id": str(fm.get("id") or stem), "summary": summary,
                "sections_present": [k for k in SECTIONS if k in sec_content],
                "sections": {k: sec_content.get(k, "") for k in SECTIONS}})
    return rec


def load_rules(path, lab, issues, rel):
    out = []
    try:
        data = yaml.safe_load(open(path, encoding="utf-8").read())
    except (yaml.YAMLError, UnicodeDecodeError) as e:
        issues.add("ERROR", lab, rel, "E-RULES-YAML", "rules.yaml lỗi: " + str(e).replace("\n", " ")[:300])
        return out
    if data is None:
        issues.add("WARN", lab, rel, "W-RULES-EMPTY", "rules.yaml rỗng")
        return out
    if isinstance(data, dict):
        flat = []
        for key, val in data.items():
            if isinstance(val, list):
                for item in val:
                    if isinstance(item, dict):
                        item = dict(item)
                        item.setdefault("_group", key)
                        flat.append(item)
        issues.add("ERROR", lab, rel, "E-RULES-TYPE", f"rules.yaml là mapping (nhóm: {', '.join(map(str, data.keys()))}) thay vì list phẳng; đã đọc tạm {len(flat)} mục để kiểm")
        data = flat
    if not isinstance(data, list):
        issues.add("ERROR", lab, rel, "E-RULES-TYPE", "rules.yaml phải là list các luật")
        return out
    for i, r in enumerate(data):
        if not isinstance(r, dict):
            issues.add("ERROR", lab, rel, "E-RULE-NOT-MAP", f"rule[{i}] không phải mapping")
            continue
        rid = r.get("id", f"#{i}")
        for k in RULE_KEYS:
            if k not in r or r[k] in (None, ""):
                issues.add("ERROR", lab, rel, "E-RULE-KEY", f"rule `{rid}` thiếu `{k}`")
        if r.get("evidence_level") is not None and str(r.get("evidence_level")) not in EVIDENCE:
            issues.add("ERROR", lab, rel, "E-RULE-EVIDENCE", f"rule `{rid}` evidence_level `{r.get('evidence_level')}` không hợp lệ")
        if r.get("rule_type") is not None and r.get("rule_type") not in RULE_TYPES:
            issues.add("ERROR", lab, rel, "E-RULE-RTYPE", f"rule `{rid}` rule_type `{r.get('rule_type')}` không hợp lệ")
        rr = dict(to_jsonable(r))
        rr["_lab"] = lab
        rr["_origin"] = f"{rel}#{i}"
        out.append(rr)
    return out


def load_examples(path, lab, issues, rel):
    out = []
    with open(path, encoding="utf-8", errors="replace") as f:
        for n, line in enumerate(f, 1):
            s = line.strip()
            if not s:
                continue
            try:
                e = json.loads(s)
            except json.JSONDecodeError as ex:
                issues.add("ERROR", lab, rel, "E-EX-JSON", f"dòng {n}: JSON lỗi ({ex.msg})")
                continue
            if not isinstance(e, dict):
                issues.add("ERROR", lab, rel, "E-EX-TYPE", f"dòng {n}: không phải object")
                continue
            for k in EXAMPLE_KEYS:
                if k not in e or e[k] in (None, ""):
                    issues.add("ERROR", lab, rel, "E-EX-KEY", f"dòng {n} (`{e.get('id')}`): thiếu `{k}`")
            if e.get("evidence_level") is not None and str(e.get("evidence_level")) not in EVIDENCE:
                issues.add("ERROR", lab, rel, "E-EX-EVIDENCE", f"dòng {n}: evidence_level `{e.get('evidence_level')}` không hợp lệ")
            if "hypothetical" in e and not isinstance(e["hypothetical"], bool):
                issues.add("WARN", lab, rel, "W-EX-HYPO", f"dòng {n}: hypothetical phải là true/false")
            if "hypothetical" not in e:
                issues.add("WARN", lab, rel, "W-EX-HYPO-MISSING", f"dòng {n} (`{e.get('id')}`): không ghi hypothetical true/false")
            e["_lab"] = lab
            e["_origin"] = f"{rel}:{n}"
            out.append(e)
    return out


def build(root, pattern, out_dir, dry_run=False):
    issues = Issues()
    submissions = [s for s in sorted(glob.glob(os.path.join(root, "*", "research", pattern))) if os.path.isdir(s)]
    cards, rules, examples, subs = [], [], [], []
    for sub in submissions:
        lab = os.path.basename(os.path.dirname(os.path.dirname(sub)))
        subname = os.path.basename(sub)
        info = {"lab": lab, "submission": subname, "path": sub, "cards": 0, "rules": 0, "examples": 0, "status": None}
        readme = os.path.join(sub, "README.md")
        if os.path.isfile(readme):
            fm_text, _ = split_frontmatter(open(readme, encoding="utf-8", errors="replace").read())
            try:
                fm = yaml.safe_load(fm_text) if fm_text else {}
                info["status"] = (fm or {}).get("status") if isinstance(fm, dict) else None
            except yaml.YAMLError:
                issues.add("WARN", lab, f"{subname}/README.md", "W-README-YAML", "README frontmatter lỗi YAML")
        else:
            issues.add("WARN", lab, f"{subname}/README.md", "W-README-MISSING", "Chưa có README.md")
        if info["status"] != "submitted":
            issues.add("INFO", lab, f"{subname}/README.md", "I-NOT-SUBMITTED", f"status = {info['status']!r} (chưa nộp — kết quả có thể đổi)")
        cfiles = sorted(glob.glob(os.path.join(sub, "cards", "*.md")))
        if not cfiles:
            issues.add("WARN", lab, f"{subname}/cards/", "W-NO-CARDS", "Không có thẻ nào trong cards/")
        for c in cfiles:
            rel = f"{subname}/cards/{os.path.basename(c)}"
            rec = check_card(c, lab, issues, rel)
            rec["submission"] = subname
            rec["_rel"] = rel
            cards.append(rec)
        info["cards"] = len(cfiles)
        rp = os.path.join(sub, "rules.yaml")
        if os.path.isfile(rp):
            rs = load_rules(rp, lab, issues, f"{subname}/rules.yaml")
            rules += rs
            info["rules"] = len(rs)
        else:
            issues.add("WARN", lab, f"{subname}/rules.yaml", "W-NO-RULES", "Chưa có rules.yaml")
        ep = os.path.join(sub, "examples.jsonl")
        if os.path.isfile(ep):
            es = load_examples(ep, lab, issues, f"{subname}/examples.jsonl")
            examples += es
            info["examples"] = len(es)
        else:
            issues.add("WARN", lab, f"{subname}/examples.jsonl", "W-NO-EXAMPLES", "Chưa có examples.jsonl")
        subs.append(info)

    ids = {}
    for c in cards:
        ids.setdefault(c["id"], []).append(c)
    for cid, lst in ids.items():
        if len(lst) > 1:
            for c in lst:
                issues.add("ERROR", c["lab_folder"], c["_rel"], "E-DUP-ID", f"id `{cid}` trùng với " + ", ".join(x["_rel"] for x in lst if x is not c))
    card_ids = set(ids)
    for c in cards:
        rel_ids = c.get("frontmatter", {}).get("related") or []
        if isinstance(rel_ids, list):
            for r in rel_ids:
                if str(r) not in card_ids:
                    issues.add("WARN", c["lab_folder"], c["_rel"], "W-RELATED-UNKNOWN", f"related `{r}` không có trong corpus lần chạy này")
    seen = {}
    for r in rules:
        r["_card_exists"] = str(r.get("card")) in card_ids
        if not r["_card_exists"]:
            issues.add("ERROR", r["_lab"], r["_origin"].split("#")[0], "E-RULE-CARD", f"rule `{r.get('id')}` trỏ card `{r.get('card')}` không tồn tại")
        if r.get("id") in seen:
            issues.add("ERROR", r["_lab"], r["_origin"].split("#")[0], "E-RULE-DUP", f"rule id `{r.get('id')}` trùng (cũng ở {seen[r.get('id')]})")
        else:
            seen[r.get("id")] = r["_origin"]
    seen = {}
    for e in examples:
        e["_card_exists"] = str(e.get("card")) in card_ids
        f = e["_origin"].rsplit(":", 1)[0]
        if not e["_card_exists"]:
            issues.add("ERROR", e["_lab"], f, "E-EX-CARD", f"example `{e.get('id')}` trỏ card `{e.get('card')}` không tồn tại")
        if e.get("id") in seen:
            issues.add("ERROR", e["_lab"], f, "E-EX-DUP", f"example id `{e.get('id')}` trùng (cũng ở {seen[e.get('id')]})")
        else:
            seen[e.get("id")] = e["_origin"]

    for c in cards:
        mine = [i for i in issues.items if i["file"] == c["_rel"]]
        c["errors"] = sum(1 for i in mine if i["level"] == "ERROR")
        c["warnings"] = sum(1 for i in mine if i["level"] == "WARN")
        c["valid"] = c["errors"] == 0
        c["issues"] = [f"{i['level']} {i['code']}: {i['msg']}" for i in mine]

    summary = {
        "generated_at": dt.datetime.now().astimezone().isoformat(timespec="seconds"),
        "root": root, "glob": pattern, "submissions": subs,
        "totals": {"cards": len(cards), "cards_valid": sum(c["valid"] for c in cards), "rules": len(rules),
                   "examples": len(examples),
                   "errors": sum(1 for i in issues.items if i["level"] == "ERROR"),
                   "warnings": sum(1 for i in issues.items if i["level"] == "WARN")},
        "evidence_histogram": {lv: sum(1 for c in cards if str(c.get("frontmatter", {}).get("evidence_level")) == lv) for lv in sorted(EVIDENCE)},
    }
    if not dry_run:
        os.makedirs(out_dir, exist_ok=True)
        keys = ("id", "lab_folder", "submission", "file", "path", "sha256", "valid", "errors", "warnings", "summary", "sections_present", "frontmatter", "issues")
        index = [{k: c[k] for k in keys} for c in sorted(cards, key=lambda x: x["id"])]
        write(os.path.join(out_dir, "cards-index.json"), json.dumps({"summary": summary, "cards": index}, ensure_ascii=False, indent=2))
        write(os.path.join(out_dir, "cards.all.jsonl"), "".join(json.dumps({"id": c["id"], "lab": c["lab_folder"], "valid": c["valid"], "frontmatter": c["frontmatter"], "sections": c["sections"]}, ensure_ascii=False) + "\n" for c in sorted(cards, key=lambda x: x["id"])))
        header = f"# rules.all.yaml — hợp nhất từ {len(subs)} bài nộp ({pattern}); sinh bởi build_corpus.py lúc {summary['generated_at']}.\n# KHÔNG sửa tay; sửa rules.yaml của lab rồi chạy lại.\n"
        write(os.path.join(out_dir, "rules.all.yaml"), header + yaml.safe_dump(sorted(rules, key=lambda r: (r["_lab"], str(r.get("id")))), allow_unicode=True, sort_keys=False, width=200))
        write(os.path.join(out_dir, "examples.all.jsonl"), "".join(json.dumps(e, ensure_ascii=False) + "\n" for e in examples))
        write(os.path.join(out_dir, "validation.json"), json.dumps({"summary": summary, "issues": issues.items}, ensure_ascii=False, indent=2))
        write(os.path.join(out_dir, "validation-report.md"), render_report(summary, issues, cards))
    return summary, issues, cards


def write(path, text):
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


def render_report(summary, issues, cards):
    t = summary["totals"]
    L = ["# Validation report — corpus thẻ kỹ thuật", "",
         f"Sinh lúc {summary['generated_at']} bởi `build_corpus.py`. Gốc `{summary['root']}`, mẫu `{summary['glob']}`.",
         "Schema: `_shared/CARD_SCHEMA.md`. ERROR = vi phạm schema (thẻ chưa hợp lệ để train); WARN = nên sửa; INFO = trạng thái.", "",
         f"**Tổng:** {t['cards']} thẻ, {t['cards_valid']} hợp lệ (0 ERROR); {t['rules']} luật; {t['examples']} ví dụ; {t['errors']} ERROR; {t['warnings']} WARN.", "",
         "Phân bố evidence_level (thẻ): " + ", ".join(f"{k}={v}" for k, v in summary["evidence_histogram"].items()), "",
         "## Theo bài nộp", "", "| Lab | Bài nộp | status | thẻ | hợp lệ | luật | ví dụ | ERROR | WARN |", "|---|---|---|---|---|---|---|---|---|"]
    for s in summary["submissions"]:
        mine = [i for i in issues.items if i["lab"] == s["lab"]]
        valid = sum(1 for c in cards if c["lab_folder"] == s["lab"] and c["valid"])
        L.append(f"| {s['lab']} | {s['submission']} | {s['status']} | {s['cards']} | {valid} | {s['rules']} | {s['examples']} | {sum(1 for i in mine if i['level']=='ERROR')} | {sum(1 for i in mine if i['level']=='WARN')} |")
    L += ["", "## Mã lỗi gặp nhiều nhất", "", "| mã | mức | số lần |", "|---|---|---|"]
    counts = {}
    for i in issues.items:
        counts[(i["code"], i["level"])] = counts.get((i["code"], i["level"]), 0) + 1
    for (code, lv), n in sorted(counts.items(), key=lambda x: (-x[1], x[0])):
        L.append(f"| {code} | {lv} | {n} |")
    for s in summary["submissions"]:
        L += ["", f"## {s['lab']} — {s['submission']}", ""]
        mine = [i for i in issues.items if i["lab"] == s["lab"]]
        if not mine:
            L.append("Không có lỗi/cảnh báo.")
            continue
        files = list(dict.fromkeys(i["file"] for i in mine))
        for f in files:
            L.append(f"### `{f}`")
            for i in mine:
                if i["file"] == f:
                    L.append(f"- **{i['level']}** `{i['code']}` — {i['msg']}")
            L.append("")
    return "\n".join(L) + "\n"


def main(argv=None):
    ap = argparse.ArgumentParser(description="Build + validate the editing-agent training corpus from lab cards.")
    ap.add_argument("--root", default="C:/Users/V2-M4/RND-EDITING")
    ap.add_argument("--glob", default="2026-12-11_cycle02-*")
    ap.add_argument("--out", default=None)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--strict", action="store_true")
    a = ap.parse_args(argv)
    out = a.out or os.path.join(a.root, "_staging", "corpus")
    summary, issues, cards = build(a.root, a.glob, out, a.dry_run)
    print(json.dumps(summary["totals"], ensure_ascii=False))
    for s in summary["submissions"]:
        print(f"  {s['lab']:<18} {s['submission']:<40} status={s['status']} cards={s['cards']} rules={s['rules']} examples={s['examples']}")
    if not a.dry_run:
        print("wrote:", out)
    return 1 if (a.strict and summary["totals"]["errors"]) else 0


if __name__ == "__main__":
    sys.exit(main())
