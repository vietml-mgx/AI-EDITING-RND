# In mốc từng từ (frame @30 fps) trong các đoạn MG + thẻ nhân vật để canh nhịp motion Phase 3
import json, sys
J = json.load(open(r"C:\Users\ceomg\viet-work\tram4\loi\giong_16k.json", encoding="utf-8"))
SEG = [("MG1", 129, 244), ("THE", 244, 316), ("MG2", 461, 671), ("MG3", 761, 839), ("MG4", 884, 1215), ("MG5", 1375, 1520)]
words = [w for s in J for w in s["words"]]
for nm, a, b in SEG:
    out = []
    for w in words:
        f = round(w["s"] * 30)
        if a - 6 <= f < b:
            out.append("%s@%d" % (w["w"], f - a))
    print(nm, a, b, "(%d f):" % (b - a), " ".join(out))
