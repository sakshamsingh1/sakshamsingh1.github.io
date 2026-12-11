"""Regenerate docs/index.html publications from data/publications.json."""
from pathlib import Path
from html import escape
import json
import re

ROOT = Path(__file__).resolve().parent.parent
data = json.loads((ROOT / 'data/publications.json').read_text())
rows = []
for paper in data['publications']:
    assert paper['contribution'] in {'lead', 'collaborative'}
    project = next((x['url'] for x in paper['links'] if x['label'] == 'Project Page'), paper['links'][0]['url'])
    authors = ''.join('<strong>' + escape(x) + '</strong>' if x in {'Saksham Singh Kushwaha', 'Saksham Kushwaha'} else '<sup>' + escape(x) + '</sup>' if x in {'*', '†'} else escape(x) for x in re.split(r'(Saksham Singh Kushwaha|Saksham Kushwaha|\*|†)', paper['authors']))
    links = ''.join('<a href="' + escape(x['url'], quote=True) + '">' + escape('Project' if x['label'] == 'Project Page' else x['label']) + '</a>' for x in paper['links'])
    preview = f'<img src="{escape(paper["image"], quote=True)}" alt="{escape(paper["title"], quote=True)} research preview" width="{paper["image_width"]}" height="{paper["image_height"]}" loading="lazy" decoding="async">'
    if paper.get('image_still'):
        preview = '<picture><source media="(prefers-reduced-motion: reduce)" srcset="' + escape(paper['image_still'], quote=True) + '">' + preview + '</picture>'
    rows.append(f'''<article class="publication" id="paper-{escape(paper['id'])}" data-contribution="{paper['contribution']}" aria-labelledby="title-{escape(paper['id'])}">
  <a class="paper-preview" href="{escape(project, quote=True)}" aria-label="View project: {escape(paper['title'], quote=True)}">{preview}</a>
  <div class="paper-copy">
    <p class="paper-venue">{escape(paper['venue'])}</p>
    <h3 class="paper-title" id="title-{escape(paper['id'])}"><a href="{escape(project, quote=True)}">{escape(paper['title'])}</a></h3>
    <p class="paper-authors">{authors}</p>
    <p class="paper-summary">{escape(paper['summary'])}</p>
    <div class="paper-links">{links}</div>
  </div>
</article>''')

path = ROOT / 'docs/index.html'
html = path.read_text()
html = re.sub(r'<!-- PUBLICATIONS:START -->.*?<!-- PUBLICATIONS:END -->', lambda _: '<!-- PUBLICATIONS:START -->\n' + '\n'.join(rows) + '\n<!-- PUBLICATIONS:END -->', html, flags=re.S)
html = re.sub(r'(<span[^>]+id="publication-count"[^>]*>).*?(</span>)', lambda match: match[1] + str(len(rows)) + ' publications' + match[2], html)
path.write_text(html)
print(f'Rendered {len(rows)} publications.')
