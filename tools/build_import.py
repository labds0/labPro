import os
# One-time builder: reads the old Access database (reference tables only: tests, units, ranges, prices, antibiotics, ready comments).
# It never reads patient, visit or result tables. Output: src/imported.js
import pickle,collections,json,re,sys
from access_parser import AccessParser
db=AccessParser(sys.argv[1])
def rows(t):
    d=db.parse_table(t);k=list(d);return [dict(zip(k,v)) for v in zip(*[d[x] for x in k])]
ta=rows('testall');nm=rows('normal');pr=rows('price');ab=rows('Antibiotic 2');cm=rows('Comment')
def cl(s):
    s=re.sub(r'[;|~]',',',str(s).replace('\r',' ').replace('\n',' / '));return re.sub(r'\s+',' ',s).strip()
def yrs(v,u):
    u=(u or '').lower()
    return v/365.25 if u.startswith('day') else v/12 if u.startswith('month') else float(v)
def sx(s):
    s=(s or '').lower();return 'F' if s.startswith('fem') or s=='female' or 'male' in s and s!='male' and s!='all' else 'M' if s=='male' else ''
byc=collections.defaultdict(list)
for r in nm: byc[r['code']].append(r)
prices=collections.defaultdict(list)
for r in pr:
    if r['Price'] and (r['sorcee'] or '').lower().startswith('indi'): prices[r['code']].append(r['Price'])
tests=[];seen=set()
hdr={(r['profname'] or '').strip().lower() for r in ta}
for r in ta:
    name=cl(r['testname'] or '')
    if not name or r['code'] in seen: continue
    seen.add(r['code'])
    rs=byc.get(r['code'],[])
    unit=collections.Counter(cl(x['test unit']) for x in rs if x['test unit']).most_common(1)
    unit=unit[0][0] if unit else ''
    bands=[];txt=''
    for x in rs:
        a=yrs(x['agefrom'] or 0,x['ag']);b=yrs(x['ageto'] if x['ageto'] is not None else 120,x['ag'])
        if x['ag']=='all':a,b=0,120
        lo,hi=x['L'],x['H']
        t=cl(x['Normal']) if x['Normal'] else ''
        if lo is None and hi is None:
            if t and not txt: txt=t[:160]
            continue
        if lo is None: lo=0
        if hi is None: continue
        s=sx(x['sex']);bands.append({'a':round(a,3),'b':round(b,3),'s':s,'lo':lo,'hi':hi})
    d=[];[d.append(b) for b in bands if b not in d];bands=d
    def adult(sex):
        c=[b for b in bands if b['a']<=30<=b['b'] and b['s'] in (sex,'')]
        c.sort(key=lambda b:(b['s']=='',b['b']-b['a']))
        return c[0] if c else None
    m,f=adult('M'),adult('F')
    rng=''
    if m or f:
        mm=m or f;ff=f or m
        rng=f"{mm['lo']:g}-{mm['hi']:g}"+(f"/{ff['lo']:g}-{ff['hi']:g}" if (mm['lo'],mm['hi'])!=(ff['lo'],ff['hi']) else '')
    elif txt: rng='t:'+txt
    p=prices.get(r['code'])
    pv=p[-1] if p else 0
    tests.append({'code':r['code'],'name':name,'abre':cl(r['Abre'] or ''),'unit':unit,'range':rng,'bands':[b for b in bands] if len(bands)>1 else [],'cat':cl(r['profname'] or 'Other'),'sample':cl(r['tube'] or ''),'price':pv,'pmulti':sorted(set(p)) if p and len(set(p))>1 else None,'order':r['Order']})
out={'tests':tests,'abx':sorted({cl(a['Antibiotic']) for a in ab if a['Antibiotic']}),'abxAbbr':{cl(a['Antibiotic']):cl(a['Abrev']) for a in ab if a['Antibiotic'] and a['Abrev']},
 'comments':[{'for':cl(c['Pname'] or ''),'text':re.sub(r'\s+',' ',str(c['Comment']).replace('\r',' ').replace('\n',' ')).strip()} for c in cm if c['Comment'] and str(c['Comment']).strip()]}
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','imported.js'),'w').write('window.IMPORT='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';')
print(len(tests),'tests',sum(1 for t in tests if t['price']),'priced',sum(1 for t in tests if t['pmulti']),'multi-price',sum(1 for t in tests if t['bands']),'banded',sum(1 for t in tests if t['range']),'with range',len(out['abx']),'abx',len(out['comments']),'comments')
