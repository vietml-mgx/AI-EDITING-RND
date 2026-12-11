from PIL import Image, ImageDraw
F=[126,300,318,458,673,758,841,881,1217,1372,1522]
s=Image.new("RGB",(270*6,480*2))
for i,f in enumerate(F):
  im=Image.open(r"C:\Users\ceomg\viet-work\tram4\mot\f%d.png"%i).convert("RGB"); d=ImageDraw.Draw(im); d.rectangle((0,0,70,26),fill=(0,0,0)); d.text((4,4),str(f),fill=(255,255,0)); s.paste(im,((i%6)*270,(i//6)*480))
s.save(r"C:\Users\ceomg\viet-work\tram4\mot\_mat.jpg")