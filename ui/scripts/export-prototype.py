"""Verify/copy the frozen reference downloads; never rewrite the approved reference."""
from pathlib import Path
import re
import shutil
import zipfile

root = Path(__file__).resolve().parent.parent
reference = root / 'prototype'
page = (reference / 'index.html').read_text()
scripts = re.findall(r'<script src="([^"?]+)(?:\?[^\"]*)?" defer></script>', page)
standalone = re.sub(r'  <script src="[^\"]+" defer></script>\n', '', page)
standalone = re.sub(r'  <link rel="stylesheet" href="styles.css[^\"]*">', lambda _: '<style>\n' + (reference / 'styles.css').read_text() + '\n</style>', standalone)
standalone = standalone.replace('</body>', '\n'.join('<script>\n' + (reference / name).read_text().replace('</script', '<\\/script') + '\n</script>' for name in scripts) + '\n</body>')
assert standalone == (reference / 'portside-prototype.html').read_text(), 'The frozen reference export must match its original sources.'
with zipfile.ZipFile(reference / 'portside-source.zip') as bundle:
    assert bundle.testzip() is None
shutil.copyfile(reference / 'portside-prototype.html', root / 'static' / 'portside-prototype.html')
shutil.copyfile(reference / 'portside-source.zip', root / 'static' / 'portside-reference-source.zip')
shutil.copyfile(reference / 'demo-node-backend.zip', root / 'static' / 'demo-node-backend.zip')
print(f'Verified frozen reference with {len(scripts)} inline modules and copied its original downloads.')
