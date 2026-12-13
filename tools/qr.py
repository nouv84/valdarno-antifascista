# Genera un codice QR in SVG compatto: python3 tools/qr.py URL FILE.svg
# Usato da tools/cartelli.cjs per le schede dei luoghi della memoria. Nessun parametro di tracciamento.
import sys, qrcode
url, out = sys.argv[1], sys.argv[2]
q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=3)
q.add_data(url); q.make(fit=True)
m = q.get_matrix(); n = len(m); d = []
for y, row in enumerate(m):
    x = 0
    while x < n:
        if row[x]:
            s = x
            while x < n and row[x]: x += 1
            d.append(f'M{s},{y}h{x - s}v1h-{x - s}z')
        else:
            x += 1
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n} {n}" shape-rendering="crispEdges">'
       f'<!-- {url} --><rect width="{n}" height="{n}" fill="#fff"/><path fill="#000" d="{"".join(d)}"/></svg>\n')
open(out, 'w').write(svg)
