import subprocess, os
from PIL import Image, ImageDraw
W = r'C:\Users\ceomg\viet-work\tram-saas\render'; src = os.path.join(W, 'SAAS_full_1080.mov'); cuts = [181,252,322,392,461,562,731,812,918,1108,1171,1264,1326,1410,1478,1572,1646]; offs = [-3,-2,-1,0,1,3]
cw, ch = 120, 213; S = Image.new('RGB', (len(offs)*cw*2 + 20, ((len(cuts)+1)//2)*(ch+4)), (20,20,20)); d = ImageDraw.Draw(S)
for i, c in enumerate(cuts):
    for j, o in enumerate(offs):
        f = c + o; p = os.path.join(W, '_c.png')
        subprocess.run(['ffmpeg','-v','error','-y','-ss','%.4f' % ((f+0.25)/30),'-i',src,'-frames:v','1','-vf','scale=%d:%d' % (cw,ch),p], check=True)
        im = Image.open(p).convert('RGB'); x = (i%2)*(len(offs)*cw+20) + j*cw; y = (i//2)*(ch+4); S.paste(im, (x,y))
        d.rectangle([x,y,x+cw-1,y+ch-1], outline=(255,0,0) if o==0 else (60,60,60)); d.text((x+3,y+3), str(f), fill=(255,255,0))
S.save(os.path.join(W, '_cuts_sheet.jpg'), quality=88); print(S.size)