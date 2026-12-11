#!/usr/bin/env python3
"""Kiem tra prompt character sheet: do dai (< 3000 ky tu), du khoi, dung thu tu, khong sot placeholder.

Cach dung:
    python3 check_prompt.py prompt.txt
    cat prompt.txt | python3 check_prompt.py
"""
import sys

LIMIT = 3000          # tran cung: so ky tu phai NHO HON gia tri nay
TARGET = 2950         # muc an toan khuyen nghi
BLOCKS = ["OUTPUT FORMAT", "ROLES", "FACE LOCK", "OUTFIT LOCK", "BODY LOCK",
          "PANEL 1", "PANEL 2", "PANEL 3", "LIGHTING", "STYLE"]


def main():
    text = open(sys.argv[1], encoding="utf-8").read() if len(sys.argv) > 1 else sys.stdin.read()
    text = text.strip()
    n = len(text)
    problems, warnings = [], []

    if n >= LIMIT:
        problems.append(f"Qua dai: {n} ky tu (phai < {LIMIT}). Cat {n - TARGET}+ ky tu theo thang nen.")
    elif n > TARGET:
        warnings.append(f"{n} ky tu: hop le nhung sat tran, nen nen ve <= {TARGET}.")

    positions = []
    for b in BLOCKS:
        i = text.find(b)
        if i < 0:
            problems.append(f"Thieu khoi: {b}")
        positions.append(i)
    found = [p for p in positions if p >= 0]
    if found != sorted(found):
        problems.append("Cac khoi sai thu tu (chuan: " + " > ".join(BLOCKS) + ").")

    if "[" in text or "]" in text or "{{" in text:
        problems.append("Con sot placeholder [ ] hoac {{ }} chua dien.")
    if "16:9" not in text:
        problems.append("Thieu '16:9' trong OUTPUT FORMAT.")
    p3 = text.find("PANEL 3")
    if p3 >= 0 and "Never the" not in text[p3:text.find("LIGHTING") if "LIGHTING" in text else None]:
        warnings.append("PANEL 3 chua neu dich danh mon do cua anh mat can bo ('Never the ...').")
    if not text.isascii():
        warnings.append("Co ky tu ngoai ASCII (dau tieng Viet, ngoac cong...). Prompt nen la tieng Anh thuan.")

    print(f"Do dai: {n} ky tu (gioi han < {LIMIT})")
    for w in warnings:
        print("CANH BAO:", w)
    for p in problems:
        print("LOI:", p)
    if not problems:
        print("OK")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
