import sys,json
sys.path.insert(0,'/home/claude/ret/a132');sys.path.insert(0,'/home/claude/ret')
import gen2,copy132
CFG=copy132.CFG
out=[];want=sys.argv[1:]
for k,c in enumerate(CFG):
    if want and c['slug'] not in want: continue
    d,m,F=copy132.client(c,k)
    gen2.build(d)
    out.append(dict(i=c['i'],slug=c['slug'],m=m))
print(len(out))
