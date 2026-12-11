from PIL import Image
a = Image.open(r'G:\Duc Viet\MagentX\TRAM\4\_AE\higgsfield\hf_chon-model.png').convert('RGB'); W = a.size[0]
hdr = a.crop((0, 0, W, 72)); rows = [a.crop((0, 74, W, 130)), a.crop((0, 410, W, 466)), a.crop((0, 522, W, 578))]
out = Image.new('RGB', (W, 72 + 3 * 56 + 12), a.getpixel((5, 300))); out.paste(hdr, (0, 0))
for i, r in enumerate(rows): out.paste(r, (0, 72 + i * 56))
out.save(r'G:\Duc Viet\MagentX\TRAM\4\_AE\higgsfield\hf_chon-model_3-model.png'); print(out.size)