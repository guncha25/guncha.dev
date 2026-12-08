import re, os, sys
root = 'public'
pages = ['index.html', 'lv/index.html', 'privacy/index.html', 'terms/index.html', '404.html', 'assets/site.css', 'assets/world.css', 'assets/examples.css']
bad = []
for p in pages:
    s = open(os.path.join(root, p)).read()
    refs = re.findall(r'(?:href|src|poster|content)="([^"]+)"', s) + re.findall(r'url\(([^)]+)\)', s) + re.findall(r'srcset="([^"]+)"', s)
    for r in refs:
        r = r.strip('\'"').split(' ')[0]
        if r.startswith(('http', 'mailto:', '#', 'data:', 'tel:')) or not r or ' ' in r.strip():
            continue
        if not (r.startswith('/') or r.startswith('.')):
            continue
        path = r.split('#')[0].split('?')[0]
        f = os.path.normpath(os.path.join(root, path.lstrip('/')) if path.startswith('/') else os.path.join(root, os.path.dirname(p), path))
        if os.path.isdir(f): f = os.path.join(f, 'index.html')
        if not os.path.exists(f): bad.append((p, r))
for b in bad: print('missing', *b)
print('BROKEN', len(bad))
