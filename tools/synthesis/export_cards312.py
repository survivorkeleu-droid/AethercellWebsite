"""Generate static pages from extracted game. Run with PLAY_DIR and a new output directory. No deployment."""
import json,re,sys,shutil,html
from pathlib import Path
src,out=map(Path,sys.argv[1:])
out.mkdir(parents=True,exist_ok=True)
wiki=(src/'atlas-wiki.html').read_text()
rows=[r for r in json.loads(wiki.split('type="application/json">')[1].split('</script>')[0]) if r.get('tile')]
css='\n'.join(re.findall(r'<style[^>]*>(.*?)</style>',wiki.split('</head>')[0],re.S))
colors=dict(zip('Neutral Rot Orange Gelb Grün Türkis Blau Indigo'.split(),'neutral red orange yellow green turquoise blue indigo'.split()))
groups={v:[] for v in colors.values()}
groups.update({v+'-mixes':[] for v in list(colors.values())[1:]})
rules={}
def style(m):
 key=rules.setdefault(m[1],len(rules))
 return f'data-style312="{key}"'
images=set();recent=[]
for r in rows:
 parts=r['color'].split(' → ')
 dest=colors[parts[0]]+('-mixes' if len(parts)>1 else '')
 face=re.sub('style="([^"]*)"',style,r['face'])
 assert '<script' not in face and 'rankUC' not in face and 'steps60' in face
 images.update(re.findall(r'\./syn-art/([a-z0-9-]+\.webp)',face))
 groups[dest].append(f'<article id="card-{r["id"]}"><small>{html.escape(r["color"])} · #{r["id"]}</small>{face}</article>')
 if len(recent)<12:recent.append(groups[dest][-1])
css+='\n'.join(f'[data-style312="{v}"]'+'{'+k+'}' for k,v in rules.items())
css+='\n#archive #entries article:target{outline:2px solid #ffc874}#archive nav a{padding:.32em .6em;border:1px solid #59707a;border-radius:6px}#archive main{padding-bottom:48px}'
(out/'masks312.css').write_text(css)
head="""<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'self';img-src 'self';script-src 'none';base-uri 'none'"><meta name="robots" content="noindex,follow"><title>ACQ Synthesis · Kartenarchiv</title><link rel="stylesheet" href="masks312.css"><body id="archive"><main><nav><a href="index.html">ACQ Synthesis</a><a href="../">Wiki</a><a href="starter.html">Startkarten</a><a href="../farbsiegel.html#de-title">Farbsiegel</a></nav><h1>Kartenarchiv</h1>"""
for kind in [False,True]:
 head+=('<h2>Farbfolgen</h2>' if kind else '<h2>Einzelfarben</h2>')+'<nav>'+''.join(f'<a href="{key}.html">{c} · {len(groups[key])}</a>' for c,v in colors.items() if groups.get(key:=v+('-mixes' if kind else '')) )+'</nav>'
head+='<p>Die Schriftfarbe kennzeichnet den Kartennamen. Der Hintergrund zeigt die Spielfarbe. Beide Fähigkeitsschritte können je einmal auslösen, frühestens in aufeinanderfolgenden Runden.</p><section id="entries">'
for key,cards in dict(groups,index=recent).items():
 (out/(key+'.html')).write_text(head+''.join(cards)+'</section></main></body></html>')
(out/'syn-art').mkdir(exist_ok=True)
for f in images:shutil.copyfile(src/'syn-art'/f,out/'syn-art'/f)
print(len(rows),len(images))
