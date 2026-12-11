# Dời 1 cánh tay trong tay.json (mọi toạ độ thế giới: x, y, pivot, center, hạt). python -I hh_shift_arm.py <tay.json> [<tay.json 2>] <arm_index> <dx> <dy>
import sys, json
paths = sys.argv[1:-3]
i, dx, dy = int(sys.argv[-3]), float(sys.argv[-2]), float(sys.argv[-1])
for p in paths:
    J = json.load(open(p, encoding='utf-8'))
    a = J['arms'][i]
    a['x'] = int(round(a['x'] + dx))
    a['y'] = int(round(a['y'] + dy))
    a['pivot'] = [a['pivot'][0] + dx, a['pivot'][1] + dy]
    a['center'] = [a['center'][0] + dx, a['center'][1] + dy]
    a['particles'] = [[int(round(q[0] + dx)), int(round(q[1] + dy)), *q[2:]] for q in a['particles']]
    json.dump(J, open(p, 'w', encoding='utf-8'))
    print(p, 'arm', i, a['label'], '->', a['x'], a['y'])
