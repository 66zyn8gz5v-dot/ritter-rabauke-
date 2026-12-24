# Setzt index.html aus den Teilen in src/ zusammen: python3 bauen.py
import os,base64
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'src');l=lambda n:open(os.path.join(S,n),encoding='utf8').read()
k=l('kopf.html').replace('/*FONT*/',l('font.css').strip())
i=os.path.join(S,'..','icon.png')
if os.path.exists(i):
 b='data:image/png;base64,'+base64.b64encode(open(i,'rb').read()).decode();k=k.replace('<!--ICON-->','<link rel="icon" href="%s">\n<link rel="apple-touch-icon" href="%s">'%(b,b))
open(os.path.join(S,'..','index.html'),'w',encoding='utf8').write(k+''.join(l(n) for n in('kern.js','symbole.js','level.js','welt.js','spiel.js','feinde.js','boss.js','bosse.js','szenen.js','malen.js','modi.js','hof.js','menue.js')))
