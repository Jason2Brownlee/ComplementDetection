from pathlib import Path
from html import escape
import math
P=Path(__file__).resolve().parents[1] / 'static' / 'figures'
D='#182532'; K='#52677A'; T='#B75A1B'; C='#087F83'; N='#9CA8B3'; G='#E4E9ED'
class Fig:
 def __init__(self,id,title,desc,h=290):
  self.id=id;self.h=h;self.a=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 {h}" role="img" aria-labelledby="title desc">',f'<title id="title">{escape(title)}</title><desc id="desc">{escape(desc)}</desc>',f'<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="{D}"/></marker></defs>',f'<rect width="720" height="{h}" fill="white"/>',f'<g font-family="Arial, Helvetica, sans-serif" font-size="17" fill="{D}">']
 def text(self,x,y,s,anchor='middle',size=17,bold=False,color=D):
  self.a.append(f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}" fill="{color}"'+(' font-weight="bold"' if bold else '')+f'>{escape(s)}</text>')
 def rect(self,x,y,w,h,stroke=K,fill='white',rx=0,sw=2):self.a.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
 def line(self,x1,y1,x2,y2,color=D,sw=2,dash=None,arrow=False):self.a.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{sw}"'+(f' stroke-dasharray="{dash}"' if dash else '')+(' marker-end="url(#arrow)"' if arrow else '')+'/>')
 def path(self,points,color=D,sw=2,dash=None,arrow=False):self.a.append(f'<polyline points="'+ ' '.join(f'{x:.2f},{y:.2f}' for x,y in points)+f'" fill="none" stroke="{color}" stroke-width="{sw}"'+(f' stroke-dasharray="{dash}"' if dash else '')+(' marker-end="url(#arrow)"' if arrow else '')+'/>')
 def box(self,x,y,w,h,lines,stroke=K,fill='#F5F7F8'):
  self.rect(x,y,w,h,stroke,fill,8)
  for j,s in enumerate(lines):self.text(x+w/2,y+h/2+5+(j-(len(lines)-1)/2)*22,s,size=17,bold=j==0)
 def circle(self,x,y,r,fill,stroke=None):self.a.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"'+(f' stroke="{stroke}" stroke-width="2"' if stroke else '')+'/>')
 def diamond(self,x,y,r,fill=T):self.a.append(f'<path d="M{x},{y-r} L{x+r},{y} L{x},{y+r} L{x-r},{y}Z" fill="{fill}"/>')
 def save(self): (P/(self.id+'.svg')).write_text('\n'.join(self.a+['</g></svg>'])+'\n')
f=Fig('F01-education','Negative detector education','Generate candidates, test against education examples, reject matching candidates, retain and deploy survivors.',290)
f.box(28,35,170,64,['Generate','candidates'],C)
f.box(274,35,170,64,['Test against','sample'],K)
f.line(198,67,274,67,arrow=True)
f.box(522,35,170,64,['Reject','candidate'],N)
f.line(444,67,522,67,arrow=True)
f.text(483,53,'any match',size=15)
f.box(274,155,170,62,['Retain','survivors'],C)
f.line(359,99,359,155,arrow=True)
f.text(373,132,'no match','start',15)
f.box(522,155,170,62,['Encounter','objects'],T)
f.line(444,186,522,186,arrow=True)
f.text(28,258,'Education selects recognizers; deployment evaluates objects.','start',17)
f.save()
f=Fig('F02-axes','Distinct comparison axes','Five analytically distinct axes; feasible choices can constrain one another.',290)
rows=[('Information','Sample • oracle • target labels'),('Representation','Known class • target • constraints'),('Construction','Rejection • synthesis • compilation'),('Deployment','Central • local • distributed'),('Decision','Binary • alert • abstain')]
for i,(a,b) in enumerate(rows):
 y=22+i*50;f.rect(30,y,176,40,K,'#F5F7F8',5);f.text(118,y+26,a,bold=True);f.line(206,y+20,236,y+20,arrow=True);f.rect(236,y,454,40,G,'white',5,1);f.text(252,y+26,b,'start')
f.save()
f=Fig('F03-enumeration','Explicit enumeration','One hundred states; five target states shown as diamonds.',310)
for panel in range(2):
 x0=78+360*panel; f.text(x0+99,26,['Known-class list','Target list'][panel],bold=True)
 for i in range(100):
  x=x0+(i%10)*22;y=48+(i//10)*22;target=i in [23,24,34,76,87]
  active=target if panel else not target
  if target:f.diamond(x+8,y+8,8,T if active else G)
  else:f.rect(x,y,16,16,K if active else G,K if active else G,0,1)
 f.text(x0+99,290,['95 entries','5 entries'][panel],bold=True)
f.line(360,30,360,276,G,1);f.save()
f=Fig('F04-crossover','Expected chunk counts','Analytical expected observed and absent chunk counts for r=3, with crossover near 5.19 draws.',360)
x0,y0,x1,y1=75,282,680,44
xp=lambda x:x0+(x1-x0)*x/20
yp=lambda y:y0-(y0-y1)*y/8
for y in range(0,9,2):f.line(x0,yp(y),x1,yp(y),G,1);f.text(x0-12,yp(y)+5,str(y),'end',15)
for x in [0,5,10,15,20]:f.text(xp(x),y0+24,str(x),size=15)
f.line(x0,y0,x1,y0);f.line(x0,y0,x0,y1);f.text(75,26,'Expected count per window','start',17,bold=True);f.text(380,337,'Independent uniform draws, n');
for neg,color,dash in [(False,K,None),(True,T,'8 5')]:
 vals=[]
 for j in range(201):
  n=j/10;v=8*(7/8)**n;vals.append((xp(n),yp(v if neg else 8-v)))
 f.path(vals,color,3,dash)
nstar=math.log(.5)/math.log(7/8);f.line(xp(nstar),y0,xp(nstar),yp(4),N,1,'4 4');f.circle(xp(nstar),yp(4),5,D);f.text(xp(nstar)+12,yp(4)-45,'n* ≈ 5.19','start',16);f.text(680,yp(7.6)-8,'Observed','end',17,color=K);f.text(680,yp(.65)-8,'Absent','end',17,color=T);f.save()
f=Fig('F05-construction','Alternative construction routes','Three ways to build a recognition policy.',300)
f.box(26,110,146,72,['Education','sample'],K)
for y,s in [(22,['Generate','and reject']),(112,['Construct','valid detectors']),(202,['Compile','decision rule'])]:
 f.box(240,y,200,70,s,C);f.path([(172,146),(206,146),(206,y+35),(240,y+35)],arrow=True)
f.box(526,110,168,72,['Deployed','decision policy'],T)
for y in [57,147,237]:f.path([(440,y),(484,y),(484,146),(526,146)],arrow=True)
f.save()
f=Fig('F06-holes','A structural hole under one-bit observation','Known class 00 and 11; target 01 and 10. Both local values occur in self.',300)
f.text(35,30,'Joint object space','start',bold=True);f.text(480,30,'Local projections',bold=True)
for i,(s,target) in enumerate([('00',False),('01',True),('10',True),('11',False)]):
 x=38+(i%2)*122;y=55+(i//2)*91;f.rect(x,y,110,75,T if target else K,'white',4);f.text(x+55,y+26,s,bold=True,size=20)
 if target:f.diamond(x+55,y+50,10)
 else:f.rect(x+45,y+40,20,20,K,K,0)
f.line(300,135,350,135,arrow=True);f.box(368,62,312,62,['Position 1: {0, 1}'],K);f.box(368,142,312,62,['Position 2: {0, 1}'],K);f.text(524,235,'No absent local value',bold=True,color=T);f.text(360,282,'Joint observation resolves the hole; one-bit detectors cannot.');f.save()
f=Fig('F07-locality','Equivalent local evidence','Local direct constraints and complementary detectors issue the same alert.',270)
f.box(28,90,156,72,['Local','observation'],K);f.box(265,32,214,72,['Direct model','constraint violated'],K);f.box(265,158,214,72,['Target detector','positive match'],C);f.box(566,90,126,72,['Alert'],T,'#FFF6EF');f.path([(184,126),(224,126),(224,68),(265,68)],arrow=True);f.path([(184,126),(224,126),(224,194),(265,194)],arrow=True);f.path([(479,68),(520,68),(520,126),(566,126)],arrow=True);f.path([(479,194),(520,194),(520,126),(566,126)],arrow=True);f.save()
f=Fig('F08-lifecycle','Illustrative lifecycle crossover','Chosen costs 500+2N and 5000+0.5N cross at 3000 encounters.',360)
x0,y0,x1,y1=80,283,670,44;xp=lambda x:x0+(x1-x0)*x/6000;yp=lambda y:y0-(y0-y1)*y/13000
for y in [0,3000,6000,9000,12000]:f.line(x0,yp(y),x1,yp(y),G,1);f.text(x0-10,yp(y)+5,str(y),'end',15)
for x in [0,1500,3000,4500,6000]:f.text(xp(x),y0+24,f'{x:,}',size=15)
f.line(x0,y0,x1,y0);f.line(x0,y0,x0,y1);f.text(80,26,'Chosen cost units','start',bold=True);f.text(380,337,'Encounters, N')
f.path([(xp(0),yp(500)),(xp(6000),yp(12500))],K,3);f.path([(xp(0),yp(5000)),(xp(6000),yp(8000))],C,3,'8 5');f.line(xp(3000),y0,xp(3000),yp(6500),N,1,'4 4');f.circle(xp(3000),yp(6500),5,D);f.text(xp(3000)+8,yp(6500)+25,'3,000','start',16);f.text(668,yp(12500)-7,'Direct','end',16,color=K);f.text(668,yp(8000)-10,'Educated detectors','end',16,color=C);f.save()
f=Fig('F09-conditions','Three distinct design decisions','Representation, architecture and construction inform comparative feasibility.',300)
for i,(a,b) in enumerate([('Representation','Economical target cover?'),('Deployment','Useful local evidence?'),('Construction','Cheaper to screen?')]):
 x=24+232*i;f.box(x,30,208,76,[a,b],C if i==2 else K);f.path([(x+104,106),(x+104,143),(360,143),(360,185)],arrow=i==1)
f.box(210,185,300,70,['Compare feasible alternatives','at matched requirements'],T);f.save()
f=Fig(
    'F10-model',
    'Toy model information flow',
    'The environment provides education observations and declared rules '
    'to the educator, encounter inputs to the recognizer, and ground truth '
    'to the evaluator. Recognizer decisions also reach the evaluator.',
    330
)

f.box(25,30,200,70,['Environment','X, true S and T'],K)
f.box(260,30,200,70,['Educator','sample + rules'],C)
f.box(495,30,200,70,['Deployed','recognizer'],C)

f.line(225,65,260,65,arrow=True)
f.line(460,65,495,65,arrow=True)

f.box(260,225,200,65,['Evaluator','errors and costs'],T)

f.path([(125,100),(125,257),(260,257)],arrow=True)
f.text(135,190,'Truth','start',16)

f.path([(595,100),(595,257),(460,257)],arrow=True)
f.text(585,190,'Decisions','end',16)

f.path(
    [(175,100),(175,140),(545,140),(545,100)],
    color=K,
    dash='6 4',
    arrow=True
)
f.text(360,162,'Encounter input (not labels)')

f.save()