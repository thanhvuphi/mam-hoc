"""Compile reproducible, fixed semester paper compositions from the reviewed source bank."""
import json, random, collections
from fractions import Fraction
from pathlib import Path
def load(name):return json.loads(Path('db/'+name+'.json').read_text())
bank=load('exercises')
original={p['id']:p for p in load('papers')}
output=[]
def sample(pool,n,rng):
    pool=pool[:];rng.shuffle(pool)
    selected=[];topics=set()
    for idx in pool:
        topic=bank[idx]['topic']
        if topic not in topics:selected.append(idx);topics.add(topic)
        if len(selected)==n:return selected
    return (selected+[i for i in pool if i not in selected])[:n]
for g in range(1,6):
 for t in [1,2]:
  for s in ['math','vi','en']:
   pool=[i for i,q in enumerate(bank) if (q['grade'],q['term'],q['subject'])==(g,t,s)]
   for n in range(1,51):
    id=f'{g}-{t}-{s}-{n:02}';rng=random.Random(id);sections=[]
    if id not in original:
     candidates=[i for i in pool if bank[i].get('options') or (s=='math' and str(bank[i]['answer']).replace(',','.').replace('.','',1).replace('/','',1).isdigit())]
     mc=sample(candidates,8,rng)
     def row(i,is_mc,j):
      q=bank[i];opts=q.get('options')
      if is_mc and not opts:
       ans=q['answer'];v=Fraction(ans.replace(',','.'));delta=Fraction(1,v.denominator);wrong=[]
       for a in [1,-1,2,3,-2,4]:
        z=v+delta*a
        if z<0:continue
        wrong.append(str(z) if '/' in ans or z.denominator==1 else str(round(float(z),8)).replace('.',','))
        if len(wrong)==3:break
       opts=[ans]+wrong;rng.shuffle(opts)
      return [i,opts if is_mc and not q.get('options') else None]
     written=[i for i in pool if i not in mc and not bank[i].get('options')]
     # A selection question can only be converted to written form if it is self-contained.
     if len(written)<5:
      mc=sample([i for i in candidates if bank[i].get('options')],8,rng);written=[i for i in pool if i not in mc and not bank[i].get('options')]
     ns=8 if s=='math' and len(written)>=8 else 5
     w=sample(written,ns,rng)
     assert len(w)==ns and len(mc)==8
     sections=[[row(i,True,j) for j,i in enumerate(mc)],[row(i,False,j) for j,i in enumerate(w)]]
    output.append([id,sections])
assert len(output)==1500
Path('db/semester-sets.json').write_text(json.dumps(output,ensure_ascii=False,separators=(',',':')))
