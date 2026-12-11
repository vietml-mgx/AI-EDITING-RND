# blender -b blocking_v3_broll1_<fps>fps.blend --python render_blocking.py -- <mode> <out_dir> [frames]
#  review : bản dựng 3.4 s (story 1.50–4.90) CÓ chữ → edit_000.png …  (dùng file 30 fps)
#  ref    : video tham chiếu Seedance 4.0 s (story 1.25–5.25) KHÔNG chữ → ref_000.png … (dùng file 24 fps)
#  test   : frame chỉ định (có chữ)
import bpy, sys, os, json
argv = sys.argv[sys.argv.index('--') + 1:]
mode, out = argv[0], argv[1]
os.makedirs(out, exist_ok=True)
sc = bpy.context.scene
A = next(o for o in sc.objects if o.name.startswith('CAM_A'))
B = next(o for o in sc.objects if o.name.startswith('CAM_B'))
CUT = int(sc['CUT_FRAME'])
lay = json.load(open(os.path.join(os.path.dirname(bpy.data.filepath), f'layout_{sc.render.fps}.json'), encoding='utf-8'))['frames']
def shot(fr, path):
    sc.frame_set(fr); sc.camera = A if fr < CUT else B
    sc.render.filepath = path; bpy.ops.render.render(write_still=True)
if mode == 'review':
    for i, fr in enumerate(range(lay['edit0'], lay['edit_end'] + 1)):
        shot(fr, os.path.join(out, f'edit_{i:03d}.png'))
elif mode == 'ref':
    bpy.data.collections['TEXT'].hide_render = True
    for i, fr in enumerate(range(lay['ref0'], lay['ref_end'] + 1)):
        shot(fr, os.path.join(out, f'ref_{i:03d}.png'))
elif mode == 'test':
    for fr in [int(x) for x in argv[2].split(',')]:
        shot(fr, os.path.join(out, f't{fr:03d}.png'))
print('DONE', mode, lay)
