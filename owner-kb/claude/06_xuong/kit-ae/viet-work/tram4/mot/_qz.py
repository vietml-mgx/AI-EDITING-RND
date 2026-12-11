from PIL import Image
fs=[r"C:\Users\ceomg\viet-work\tram4\mot\s04_f220.png", r"C:\Users\ceomg\viet-work\tram4\mot\s10_f470.png", r"C:\Users\ceomg\viet-work\tram4\mot\s23_f960.png"]
ims=[Image.open(f).convert("RGB") for f in fs]
s=Image.new("RGB",(sum(i.width for i in ims), max(i.height for i in ims)))
x=0
for i in ims: s.paste(i,(x,0)); x+=i.width
s.save(r"C:\Users\ceomg\viet-work\tram4\mot\_qc_zoom.jpg", quality=90); print(s.size)