import sys, re, html
from html.parser import HTMLParser

class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.skip = 0
        self.out = []
        self.links = []
        self.imgs = []
        self.title = None
        self.meta = []
        self._in_title = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ('script','style','noscript','svg'):
            self.skip += 1
        if tag == 'title':
            self._in_title = True
        if tag == 'a' and a.get('href'):
            self.links.append(a.get('href'))
        if tag == 'img':
            self.imgs.append((a.get('src') or a.get('data-src') or '', a.get('alt') or ''))
        if tag == 'meta':
            k = a.get('name') or a.get('property')
            if k and a.get('content'):
                self.meta.append((k, a.get('content')))
        if tag in ('h1','h2','h3','h4','h5','h6'):
            self.out.append('\n\n[%s] ' % tag.upper())
        elif tag in ('p','div','section','li','br','tr','header','footer','nav','article','ul','ol','form','label','button'):
            self.out.append('\n')
        if tag in ('input','textarea','select'):
            self.out.append('\n<%s name=%s type=%s placeholder=%s>' % (tag, a.get('name'), a.get('type'), a.get('placeholder')))
    def handle_endtag(self, tag):
        if tag in ('script','style','noscript','svg'):
            self.skip = max(0, self.skip-1)
        if tag == 'title':
            self._in_title = False
    def handle_data(self, data):
        if self._in_title:
            self.title = (self.title or '') + data
        if self.skip: return
        t = data.strip()
        if t:
            self.out.append(t + ' ')

src = open(sys.argv[1], encoding='utf-8', errors='replace').read()
p = P(); p.feed(src)
text = ''.join(p.out)
text = re.sub(r'[ \t]+', ' ', text)
text = re.sub(r'\n\s*\n+', '\n', text)
mode = sys.argv[2] if len(sys.argv) > 2 else 'all'
if mode in ('all','meta'):
    print('TITLE:', p.title)
    for k,v in p.meta: print('META', k, '=', v[:300])
if mode in ('all','text'):
    print('=====TEXT=====')
    print(text)
if mode in ('all','links'):
    print('=====LINKS=====')
    seen = []
    for l in p.links:
        if l not in seen: seen.append(l)
    for l in seen: print(l)
if mode in ('all','imgs'):
    print('=====IMGS=====')
    seen = []
    for s,a in p.imgs:
        if (s,a) not in seen: seen.append((s,a))
    for s,a in seen: print(s, '| alt=', a)
