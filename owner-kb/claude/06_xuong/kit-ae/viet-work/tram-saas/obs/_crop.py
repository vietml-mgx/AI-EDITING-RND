from PIL import Image
a = Image.open(r'C:\Users\ceomg\AppData\Local\Temp\claude-chrome-screenshots-Tlu8od\screenshot-1794647619591-8.jpg').convert('RGB'); a.crop((362, 141, 1228, 873)).save(r'C:\Users\ceomg\viet-work\tram-saas\obs\hf_grid.png')
m = Image.open(r'C:\Users\ceomg\AppData\Local\Temp\claude-chrome-screenshots-Tlu8od\screenshot-1794647636294-10.jpg').convert('RGB'); m.crop((20, 640, 350, 870)).save(r'C:\Users\ceomg\viet-work\tram-saas\obs\hf_menu.png')
print(a.getpixel((370, 880)), m.getpixel((200, 690)), m.getpixel((200, 709)), m.getpixel((200, 784)))