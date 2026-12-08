import re
en = open('public/index.html').read(); lv = open('public/lv/index.html').read()
ids = lambda s: re.findall(r'<(?:section|article|header|footer|main)[^>]*\sid="([^"]+)"', s)
ok = ids(en) == ids(lv) and '<html lang="lv">' in lv
eng = [w for w in ['What I build', 'Any build, with AI', 'Sample builds', 'Send me the problem', 'Skip to content', 'Launch films', 'My own app'] if w in lv]
print('ids en', ids(en)); print('ids lv', ids(lv)); print('english left', eng)
print('PARITY OK' if ok and not eng else 'PARITY FAIL')
