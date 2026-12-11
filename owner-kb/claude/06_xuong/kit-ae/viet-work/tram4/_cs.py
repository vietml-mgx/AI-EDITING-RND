from PIL import Image; import os
fs=[r"G:\Duc Viet\MagentX\TRAM\2\hf_20261109_111849_155e0fdc-e081-4535-aced-753494c9449e.png", r"G:\Duc Viet\MagentX\TRAM\3\girl_face_ref.png", r"G:\Duc Viet\MagentX\TRAM\1\hf_20261019_081334_79b3690c-7410-4d4d-a877-60e52a27bc5c.png", r"G:\Duc Viet\MagentX\TRAM\1\hf_20261020_033432_978fd990-d208-42c4-a5e6-7d3e257afb65.png", r"G:\Duc Viet\MagentX\TRAM\1\hf_20261020_035904_a7b511d7-94dc-47e4-95e0-772935cfac3f.png", r"G:\Duc Viet\MagentX\TRAM\1\hf_20261020_084108_1f31efa2-44a2-49c9-b018-d82df512ab5e.png", r"G:\Duc Viet\MagentX\TRAM\1\hf_20261020_105924_4b5ee616-1b80-4da5-b887-4b92465f0535.png", r"G:\Duc Viet\MagentX\TRAM\2\1793509094981_4355949138625743347_4355949138625743347_70a8ed1d7378fa25feaae72231e6be40.jpg"]
ims=[]
for f in fs:
  im=Image.open(f).convert("RGB"); print(os.path.basename(f)[:40], im.size); im.thumbnail((480,320)); c=Image.new("RGB",(480,320),(30,30,30)); c.paste(im,(0,0)); ims.append(c)
s=Image.new("RGB",(960,320*4))
for i,im in enumerate(ims): s.paste(im,((i%2)*480,(i//2)*320))
s.save(r"C:\Users\ceomg\viet-work\tram4\_cs_tram.jpg")