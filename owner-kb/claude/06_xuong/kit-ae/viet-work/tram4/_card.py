from PIL import Image
import numpy as np
for t in ["8.3", "9.3", "10.4"]:
    a = np.asarray(Image.open(r"C:\Users\ceomg\viet-work\tram4\card_%s.png" % t).convert("L")).astype(int)
    m = a > 18; ys, xs = np.where(m)
    print(t, "bbox x", xs.min(), xs.max(), "y", ys.min(), ys.max(), "w", xs.max() - xs.min() + 1, "h", ys.max() - ys.min() + 1)
    row = a[(ys.min() + ys.max()) // 2]; print("  corner probe top row nonblack from", np.where(a[ys.min() + 2] > 18)[0][[0, -1]])