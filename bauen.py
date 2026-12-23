# Setzt index.html aus den Teilen in src/ zusammen: python3 bauen.py
import os
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'src');l=lambda n:open(os.path.join(S,n),encoding='utf8').read()
k=l('kopf.html').replace('/*FONT*/',l('font.css').strip())
open(os.path.join(S,'..','index.html'),'w',encoding='utf8').write(k+''.join(l(n) for n in('kern.js','level.js','welt.js','spiel.js','feinde.js','boss.js','bosse.js','malen.js','modi.js','menue.js')))
