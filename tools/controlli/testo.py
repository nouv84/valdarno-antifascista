import sys,re,html
s=open(sys.argv[1],encoding='utf-8',errors='ignore').read()
s=re.sub(r'<(script|style|noscript|svg|nav|footer|header)[\s\S]*?</\1>','',s,flags=re.I)
s=re.sub(r'<br\s*/?>|</(p|div|li|h[1-6]|tr|td)>','\n',s,flags=re.I)
t=html.unescape(re.sub(r'<[^>]+>','',s))
print('\n'.join(l.strip() for l in t.split('\n') if len(l.strip())>2))
