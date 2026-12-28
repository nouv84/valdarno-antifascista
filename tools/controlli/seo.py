import re,os,sys,glob,html
R=sys.argv[1] if len(sys.argv)>1 else '.'; os.chdir(R)
probs=[]; titles={}; descs={}
for f in sorted(glob.glob('*.html')):
    s=open(f,encoding='utf8').read()
    def m(p):
        x=re.search(p,s,re.S|re.I); return html.unescape(x.group(1)).strip() if x else None
    t=m(r'<title>(.*?)</title>'); d=m(r'<meta name="description" content="([^"]*)"')
    c=m(r'<link rel="canonical" href="([^"]*)"'); og=m(r'<meta property="og:image" content="([^"]*)"')
    ogt=m(r'<meta property="og:title" content="([^"]*)"'); ogd=m(r'<meta property="og:description" content="([^"]*)"')
    lang=m(r'<html[^>]*lang="([^"]*)"'); h1=len(re.findall(r'<h1[\s>]',s))
    if f=='404.html': continue
    if not t: probs.append((f,'manca title'))
    elif len(t)>70: probs.append((f,f'title lungo {len(t)}'))
    if not d: probs.append((f,'manca description'))
    elif len(d)>165 or len(d)<70: probs.append((f,f'description {len(d)} caratteri'))
    if not c: probs.append((f,'manca canonical'))
    elif not c.endswith('/'+f) and not (f=='index.html' and c.endswith('/')): probs.append((f,'canonical '+c))
    if not og: probs.append((f,'manca og:image'))
    else:
        p=re.sub(r'^https?://[^/]+/','',og)
        if not os.path.exists(p): probs.append((f,'og:image inesistente '+p))
    if not ogt or not ogd: probs.append((f,'manca og:title/description'))
    if not lang: probs.append((f,'manca lang'))
    if h1!=1: probs.append((f,f'h1: {h1}'))
    for im in re.findall(r'<img\b[^>]*>',s):
        if not re.search(r'\balt="[^"]',im) and 'aria-hidden' not in im and 'alt=""' not in im: probs.append((f,'img senza alt '+im[:80]))
    if not re.search(r'application/ld\+json',s): probs.append((f,'manca JSON-LD'))
    if not re.search(r'hreflang',s) and not f.startswith('en') : pass
    titles.setdefault(t,[]).append(f); descs.setdefault(d,[]).append(f)
for k,v in titles.items():
    if len(v)>1: probs.append((','.join(v),'title duplicato'))
for k,v in descs.items():
    if len(v)>1: probs.append((','.join(v),'description duplicata'))
# link interni
ID={f:set(re.findall(r'\bid="([^"]+)"',open(f,encoding='utf8').read())) for f in glob.glob('*.html')}
for f in sorted(glob.glob('*.html')):
    s=open(f,encoding='utf8').read()
    ids=set(re.findall(r'\bid="([^"]+)"',s))
    for h in re.findall(r'href="([^"]+)"',s):
        h=html.unescape(h)
        if re.match(r'^(https?:|mailto:|tel:|data:|javascript:)',h) or "'" in h or '+' in h: continue
        p,_,a=h.partition('#'); p=p.split('?')[0]
        if p and not os.path.exists(p): probs.append((f,'link interno rotto '+h))
        elif p in ID and a and not a.startswith(':~:') and a not in ID[p]: probs.append((f,'ancora inesistente '+h))
        elif not p and a and a not in ids: probs.append((f,'ancora inesistente #'+a))
sm=open('sitemap.xml').read(); locs=re.findall(r'<loc>([^<]*)</loc>',sm)
for l in locs:
    p=re.sub(r'^https?://[^/]+/','',l) or 'index.html'
    if not os.path.exists(p): probs.append(('sitemap','pagina inesistente '+l))
hs=set(glob.glob('*.html'))-{'404.html'}
inmap={re.sub(r'^https?://[^/]+/','',l) or 'index.html' for l in locs}
for f in sorted(hs-inmap):
    if 'name="robots" content="noindex' in open(f if os.path.exists(f) else os.path.join('..','..',f),encoding='utf8').read(): continue  # fuori dai motori di proposito
    probs.append(('sitemap','manca '+f))
print(open('robots.txt').read())
for p in probs: print(*p,sep=' | ')
print(len(probs),'problemi')
