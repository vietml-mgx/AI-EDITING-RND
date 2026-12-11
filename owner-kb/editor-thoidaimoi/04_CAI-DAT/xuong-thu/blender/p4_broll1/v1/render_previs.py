# Render previs: blender -b previs_broll1.blend --python render_previs.py -- <mode> <out_dir> [frames]
#  mode test : các story frame chỉ định (vd 50,70,84,85,100,125,141)
#  mode edit : bản dựng story 40–141, góc 1 tới 84, CẮT ở 85 sang góc 2  → edit_%03d.png (e = story − 40)
#  mode refA / refB : take tham chiếu 5 s (150 f) KHÔNG chữ cho từng máy (dùng làm reference video khi gen)
import bpy, sys, os
argv = sys.argv[sys.argv.index('--') + 1:]
mode, out = argv[0], argv[1]
os.makedirs(out, exist_ok=True)
sc = bpy.context.scene
A = next(o for o in sc.objects if o.name.startswith('CAM_A'))
B = next(o for o in sc.objects if o.name.startswith('CAM_B'))
CUT = 85
if len(argv) > 3:
    sc.render.resolution_percentage = int(argv[3])
def shot(f, cam, path):
    sc.frame_set(f)
    sc.camera = cam
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)

if mode == 'test':
    for f in [int(x) for x in argv[2].split(',')]:
        shot(f, A if f < CUT else B, os.path.join(out, f's{f:03d}_{"A" if f < CUT else "B"}.png'))
elif mode == 'edit':
    for f in range(40, 142):
        shot(f, A if f < CUT else B, os.path.join(out, f'edit_{f - 40:03d}.png'))
elif mode in ('refA', 'refB'):
    bpy.data.collections['TEXT'].hide_render = True
    cam, f0 = (A, 1) if mode == 'refA' else (B, 31)
    for i, f in enumerate(range(f0, f0 + 150)):
        shot(f, cam, os.path.join(out, f'{mode}_{i:03d}.png'))
print('DONE', mode)
