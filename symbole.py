# Zeichnet die feinen Symbole der Oberfläche nach src/symbole.js: python3 symbole.py
# Jede Form ist eine Funktion (x,y)->Farbzeichen oder None; der dunkle Rand kommt von allein.
import os,json
from math import hypot,atan2,sin,cos,pi,degrees
r2=2**.5
def male(n,f,rand=True):
    d={}
    for y in range(n):
        for x in range(n):
            c=f(x+.5,y+.5)
            if c:d[x,y]=c
    g=[['.']*n for _ in range(n)]
    if rand:
        for x,y in d:
            for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                if 0<=x+a<n and 0<=y+b<n:g[y+b][x+a]='n'
    for(x,y),c in d.items():g[y][x]=c
    return[''.join(z).rstrip('.') or '.' for z in g]
def erst(*a):
    for c in a:
        if c:return c
def ell(x,y,cx,cy,rx,ry):return((x-cx)/rx)**2+((y-cy)/ry)**2<=1
def viel(x,y,p):
    i=False;j=len(p)-1
    for k in range(len(p)):
        (a,b),(c,d)=p[k],p[j]
        if(b>y)!=(d>y)and x<(c-a)*(y-b)/(d-b)+a:i=not i
        j=k
    return i
def strich(x,y,a,b,w):
    (x0,y0),(x1,y1)=a,b;l=(x1-x0)**2+(y1-y0)**2;t=max(0,min(1,((x-x0)*(x1-x0)+(y-y0)*(y1-y0))/l));return hypot(x-x0-t*(x1-x0),y-y0-t*(y1-y0))<=w
def klinge(x,y,ox=1.5,oy=22.5,L=28,b=2.1,gold=False):
    l=((x-ox)+(oy-y))/r2;q=((x-ox)-(oy-y))/r2
    if-.8<=l<1.6 and abs(q)<1.7:return'y'if q<.4 else'c'
    if 1.6<=l<6 and abs(q)<1.1:return't'if q<.2 else'u'
    if 6<=l<8.4 and abs(q)<5.2:return'y'if q<1.5 else'c'
    w=b if l<L-3.5 else b*(L-l)/3.5
    if 8.4<=l<L and abs(q)<w:
        if gold:return'W'if q<-.7 else'y'if q<.8 else'c'
        return'W'if q<-.5 else'M'if q<.7 else's'
def schild(x,y,cx=12,o=2,b=8.6,h=20):
    u=(y-o)/h;w=b if u<.45 else b*max(0,1-((u-.45)/.55)**1.9)
    if not(0<=u<=1 and abs(x-cx)<w):return None
    if abs(x-cx)<1.3 or abs(u-.38)<.075:return'W'if u<.1 else'y'if x<=cx+.6 else'c'
    if x<cx-b+1.7:return'V'if 0 else'b'
    return'b'if x<cx and u<.38 else'd'if(x<cx or u<.38)else'D'
def pfeil(x,y,w):# w: Drehung in 90-Grad-Schritten, 0 zeigt nach rechts
    x-=12;y-=12
    for _ in range(w):x,y=y,-x
    k=x<8.6 and x>-.4 and abs(y)<8.4-x*.95
    s=-8.4<x<=0 and abs(y)<3.6
    if k or s:return'X'if(y<-.6 if w!=1 else y<-.6)and((k and abs(y)>6.6-x*.95)or(s and y<-2))else'x'
def spirale(x,y):
    a=atan2(y-12,x-12);r=hypot(x-12,y-12)
    for k in range(3):
        m=1.8+(a+pi)/(2*pi)*3.7+k*3.7
        if m<10.6 and abs(r-m)<.95:return'W'if r-m<-.1 else'b'if k else'd'
def wirbel(x,y):
    k=klinge(x,y,5,19,20.5,1.6)
    if k:return k
    r=hypot(x-12,y-12);a=degrees(atan2(y-12,x-12))%360
    for s in(10,190):
        u=(a-s)%360
        if u<125:
            w=2.6*(1-u/130)+.35
            if abs(r-9.3)<w:return'W'if r<9.1 else'b'if u<70 else'd'
def armbrust(x,y):
    def dr(x,y):return((x-12)+(12-y))/r2,((x-12)-(12-y))/r2
    l,q=dr(x,y)
    if 11<=l<14.4 and abs(q)<2.1*(14.4-l)/3.4:return'W'if q<.2 else's'
    if-3<=l<11 and abs(q)<.65:return'e'
    m=6.4-q*q/17
    if abs(q)<9.6 and abs(l-m)<1.35:return'M'if l>m else's'
    if abs(q)<9.2 and abs(l-(-2+abs(q)*.31))<.5:return'W'
    if-13<=l<7 and abs(q)<(1.8 if l>-7 else 2.5):return'o'if q<-.6 else't'if q<.9 else'u'
    if-6<l<-3.6 and 1<q<4.4:return'y'
def wurf(x,y):
    s=schild(x*1.0+0,y,9.4,1.2,7.2,16.4)
    if s:return s
    r=hypot(x-10.5,y-10);a=degrees(atan2(y-10,x-10.5))%360
    if 0<=(a-335)%360<=120:
        u=((a-335)%360)/120
        if abs(r-11)<.5+u*1.3:return'W'if r<11 else'M'
    if viel(x,y,[(11.6,16.4),(11.6,23.6),(6.6,20.6)]):return'W'
def mut(x,y):
    k=None;u=abs(x-12)
    if y<16 and y>=1 and u<min(2.7,(y-1)*.95+.4):k='W'if x<11.2 else'y'if x<13 else'c'
    if 16<=y<18.6 and u<6.8:k='y'if y<17.4 else'c'
    if 18.6<=y<21.4 and u<1.3:k='t'
    if 21.2<=y<23.2 and u<1.9:k='y'
    if k:return k
    for a,b in(((5.6,3),(7,6)),((3.2,8.6),(6.4,9.6)),((18.4,3),(17,6)),((20.8,8.6),(17.6,9.6))):
        if strich(x,y,a,b,.75):return'y'
def stiefel(x,y):
    if 1.6<=y<5.2 and 5.4<=x<15:return'W'if y<3.2 else'e'
    if 5.2<=y<14 and 6.6<=x<13.8:return'o'if x<8.6 else't'
    if 13<=y<19 and 6.6<=x<20.5-max(0,16.4-y)*1.7:return'o'if x<8.6 or(y<15.2 and x>14)else't'
    if 19<=y<21.8 and 6.2<=x<21.4:return'c'if y<20 else'u'
    for i in range(3):
        if ell(x,y,4.6-i*1.1,8+i*2.7-1.6,3.2,1.1):return'W'if i<2 else'b'
def magnet(x,y):
    x0,y0=12,13.2;r=hypot(x-x0,y-y0);w=None
    if y>=y0 and 4<=r<=9.4:w=1
    if 3.4<=y<y0 and 4<=abs(x-x0)<=9.4:w=1
    if w:
        if y<7.4:return'W'if abs(x-x0)<8 and x<x0 or x>x0 and x-x0<6.4 else's'
        return'R'if(r>7.9 and y>y0 and x>x0)or(x>x0 and x-x0>7.8 and y<y0)else'r'if not(x<x0-7.6)else'p'
    for a,b in(((8.6,.8),(7.4,1.8)),((15.4,.8),(16.6,1.8))):
        if strich(x,y,a,b,.55):return'y'
def freund(x,y):
    if ell(x,y,16.3,9.6,1.3,1.7):return'k'if x>16.2 else'W'
    if ell(x,y,21.6,12.3,.6,.6):return'k'
    if 14.8<=y<15.6 and 15.4<x<22.4:return'R'
    if viel(x,y,[(9.6,6.6),(7.4,.8),(12.6,4.4)])or viel(x,y,[(13.4,4.4),(13.4,.4),(16.6,4.2)]):return'e'
    if ell(x,y,14,10,6.3,5.8)or ell(x,y,19,12.8,4,3.3):return'p'if y<6.4 else'r'if y<14.2 else'R'
    if viel(x,y,[(8,14),(.8,6.6),(1.4,12),(.6,16.4),(4.6,16.2),(6.4,19.6)]):return'y'if(x+y)%5<3.4 else'c'
    if ell(x,y,12.6,19.4,3,3.9):return'y'if int(y)%2 else'e'
    if ell(x,y,11,19,5.4,4.4):return'r'if x<10 else'R'
def herz(n,h=1):
    def f(x,y):
        s=n/24;x/=s;y/=s
        i=(hypot(x-7,y-8.2)<=5.9 or hypot(x-17,y-8.2)<=5.9 or(y>=8.2 and abs(x-12)<11.1-(y-8.2)*.83 and y<22))
        if not i:return None
        if h<=.25 or(h<=.75 and x>12):return'X'if hypot(x-7,y-8)<3 else'x'
        if hypot(x-6.2,y-6.6)<2.1:return'W'
        return'R'if y>8 and abs(x-12)>8.4-(y-8.2)*.83 and x>12 else'r'
    return male(n,f)
def muenze(n):
    def f(x,y):
        r=hypot(x-n/2,y-n/2)/(n/2-1)
        if r>1:return None
        a=(x-n/2)+(y-n/2)
        if r>.74:return'y'if a<n*.12 else'c'
        u=x-n/2;v=y-n/2
        if abs(u)<3 and .4<v<2.6 or -2.6<v<=.4 and(abs(u)<.99 and v>-2.2 or 2<abs(u)<3):return'c'
        return'W'if a<-n*.38 else'y'
    return male(n,f)
def stern(n,voll):
    P=[(n/2+cos(-pi/2+i*pi/5)*(n/2-.9 if i%2==0 else n*.235),n*.53+sin(-pi/2+i*pi/5)*(n/2-.9 if i%2==0 else n*.235))for i in range(10)]
    return male(n,lambda x,y:viel(x,y,P)and(('W'if x+y<n*.8 else'y'if x<n*.6 else'c')if voll else'e'))
def ton(aus):
    def f(x,y):
        if 1.6<=x<5 and 5<=y<11 or viel(x,y,[(4.6,5),(8.4,1.4),(8.4,14.6),(4.6,11)]):return'x'
        if aus:return'r'if strich(x,y,(10.6,5.4),(14.6,10.6),1)or strich(x,y,(14.6,5.4),(10.6,10.6),1)else None
        r=hypot(x-7.4,y-8);a=abs(degrees(atan2(y-8,x-7.4)))
        if a<48 and(abs(r-3.9)<.7 or abs(r-7)<.75):return'x'
    return male(16,f,False)
def pause(x,y):
    if 2.6<=y<13.4 and(3<=x<6.6 or 9.4<=x<13):return'x'
H=os.path.dirname(os.path.abspath(__file__))
LANZE=json.loads(open(os.path.join(H,'lanze.tmp')).read().replace("'",'"')) if os.path.exists(os.path.join(H,'lanze.tmp')) else None
IC={'links':male(24,lambda x,y:pfeil(24-x,y,0),False),'rechts':male(24,lambda x,y:pfeil(x,y,0),False),'sprung':male(24,lambda x,y:pfeil(x,y,3),False) if pfeil(12.5,4.5,3) else male(24,lambda x,y:pfeil(x,y,1),False),
 'schwert':male(24,klinge),'schild':male(24,schild),'wirbel':male(24,wirbel),'armbrust':male(24,armbrust),'wurf':male(24,wurf),'mut':male(24,mut),'stiefel':male(24,stiefel),'magnet':male(24,magnet),'freund':male(24,freund),'herz':herz(24),'ton':ton(0),'stumm':ton(1),'pause':male(16,pause,False)}
if __name__=='__main__':
    P=os.path.join(H,'src','symbole.js')
    if LANZE is None:
        import re;LANZE=json.loads(re.search(r'"pferd":(\[.*?\])',open(P).read()).group(1))
    IC['pferd']=LANZE;j=lambda o:json.dumps(o,separators=(',',':'))
    open(P,'w').write('/* Erzeugt von symbole.py, dort ändern */\nconst IC='+j(IC).replace('],"','],\n"')+';\nconst HERZF='+j([herz(12,0),herz(12,.5),herz(12,1)])+',HERZ_=h=>HERZF[h>.75?2:h>.25?1:0],MUENZE_='+j(muenze(14))+',STERNF='+j([stern(15,0),stern(15,1)])+',STERN_=a=>STERNF[a?1:0];\n')
