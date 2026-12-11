from PIL import Image
a = Image.open(r'C:\Users\ceomg\AppData\Local\Temp\claude-chrome-screenshots-nJlCbD\screenshot-1794673382696-1.jpg').convert('RGB')
a.crop((338, 166, 737, 753)).save(r'G:\Duc Viet\MagentX\TRAM\4\_AE\higgsfield\hf_chon-model.png')
rows = {'seedance': (348, 242, 724, 294), 'kling': (348, 578, 724, 630), 'omni': (348, 690, 724, 742)}
for k, b in rows.items(): a.crop(b).save(r'G:\Duc Viet\MagentX\TRAM\4\_AE\higgsfield\hf_row_' + k + '.png')
print('ok')