"""Import the product list from the Twinlux price list (xlsx) into the site.

Usage:  python3 scripts/import-pricelist.py "/path/to/Прайс лист.xlsx"

Writes src/data/catalog.json (sections, codes, names, units, picture ids) and the product pictures
into src/assets/products/. PRICES ARE NOT IMPORTED: the site shows a request button instead.
Only the standard library is used; pictures are then compressed by scripts/optimize-product-images.mjs.
"""
import json
import os
import re
import subprocess
import sys
import zipfile
import xml.etree.ElementTree as ET

M = '{http://schemas.openxmlformats.org/spreadsheetml/2006/main}'
A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
X = '{http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing}'
R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'

root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out_json = os.path.join(root_dir, 'src', 'data', 'catalog.json')
out_img = os.path.join(root_dir, 'src', 'assets', 'products')
os.makedirs(out_img, exist_ok=True)

z = zipfile.ZipFile(sys.argv[1])
shared = [''.join(t.text or '' for t in si.iter(M + 't')) for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall(M + 'si')]


def cell_text(c):
    v = c.find(M + 'v')
    if c.get('t') == 'inlineStr':
        return ''.join(t.text or '' for t in c.iter(M + 't'))
    if v is None:
        return ''
    return shared[int(v.text)] if c.get('t') == 's' else v.text


# Row -> picture file. A picture belongs to the row its top-left corner sits in.
rels = {r.get('Id'): r.get('Target').replace('../', 'xl/') for r in ET.fromstring(z.read('xl/drawings/_rels/drawing1.xml.rels'))}
pictures = {}
for anchor in ET.fromstring(z.read('xl/drawings/drawing1.xml')):
    start, blip = anchor.find(X + 'from'), anchor.find('.//' + A + 'blip')
    if start is None or blip is None:
        continue
    row = int(start.find(X + 'row').text) + 1
    pictures.setdefault(row, rels[blip.get(R + 'embed')])

sections, products, used = [], [], {}
section = None
for row in ET.fromstring(z.read('xl/worksheets/sheet1.xml')).find(M + 'sheetData').findall(M + 'row'):
    number = int(row.get('r'))
    cells = {re.match(r'[A-Z]+', c.get('r')).group(0): ' '.join(cell_text(c).split()) for c in row.findall(M + 'c')}
    code, name = cells.get('B', ''), cells.get('D', '')
    if number <= 3:
        continue
    if code and name:
        if section is None:
            continue
        item = {'code': code, 'name': name, 'unit': cells.get('E', 'шт') or 'шт', 'section': section}
        media = pictures.get(number)
        if media:
            image_id = os.path.splitext(os.path.basename(media))[0]
            item['image'] = image_id
            used[image_id] = media
        products.append(item)
    elif cells.get('A') and not code and not name:
        title = cells['A']
        # The list ends with terms and a list of other goods; those are not sections.
        if title[0].isdigit() or title.startswith('✔'):
            break
        section = title
        sections.append(title)

for image_id, media in used.items():
    target = os.path.join(out_img, image_id + '.png')
    with open(target, 'wb') as f:
        f.write(z.read(media))

with open(out_json, 'w', encoding='utf-8') as f:
    json.dump({'sections': sections, 'products': products}, f, ensure_ascii=False, indent=1)

# Downsize and convert the pictures to WebP so the repository stays small.
# This runs after the catalog is written: picture corrections are looked up by product code in it.
subprocess.run(['node', os.path.join(root_dir, 'scripts', 'optimize-product-images.mjs')], check=True)
print(f'sections: {len(sections)}, products: {len(products)}, with picture: {sum(1 for p in products if "image" in p)}, picture files: {len(used)}')
