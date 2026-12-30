#!/usr/bin/env python3
"""Build a self-contained offline HTML artifact with no external dependencies."""
from pathlib import Path
import csv, json, shutil
root = Path(__file__).resolve().parent
src = root / 'src'
fields = 'brand code family d D B C C0 Pu reference limiting grease oil mass source url page pdf_page note status'.split()
skf_url='https://www.skf.com/binaries/pub12/Images/0901d196802809de-Rolling-bearings---17000_1-EN_tcm_12-121486.pdf'
def read_rows(path):
    with path.open(encoding='utf-8-sig', newline='') as f:
        rows=list(csv.DictReader(f))
    if any(None in r or None in r.values() for r in rows):
        raise ValueError(f'Invalid column count in {path.name}')
    return rows
def key(r):
    return r['brand'].strip().casefold(), ' '.join(r['code'].strip().casefold().split())
def build_catalog():
    records={}; alternate=[]
    for row in read_rows(root/'data/skf_17000_1.csv'):
        r={k:row.get(k,'') for k in fields}
        r.update(brand='SKF',status='Catalog-derived',url=skf_url+'#page='+r['pdf_page'],
                 note='2018 catalog extraction; confirm current product data.')
        k=key(r)
        if k in records: raise ValueError('Duplicate SKF catalog identity: '+str(k))
        records[k]=r
    for row in read_rows(root/'data/seed.csv'):
        r={k:row.get(k,'') for k in fields}
        k=key(r)
        if k in records:
            # Do not overwrite any original catalog fields or mix editions.
            old=records[k]
            if any(float(old[x])!=float(r[x]) for x in ('d','D','B','C','C0')):
                raise ValueError('Conflicting primary values for '+str(k))
            alternate.append(r)
            old['note'] += ' Alternate product-page record retained in data/seed.csv; editions may differ.'
        else:
            records[k]=r
    catalogs = {
        'ntn.csv': {'NTN'},
        'nsk.csv': {'NSK'},
        'hr1.csv': {'FAG', 'INA'},
        'koyo_ball.csv': {'JTEKT / Koyo'},
        'koyo_roller.csv': {'JTEKT / Koyo'},
        'nachi.csv': {'NACHI'},
        'timken.csv': {'Timken'},
        'rkb_ball.csv': {'RKB'},
        'rkb_roller.csv': {'RKB'},
        'rkb_heavy.csv': {'RKB'},
        'iko.csv': {'IKO'},
        'thk.csv': {'THK'},
        'zkl_ball.csv': {'ZKL'},
        'zkl_roller.csv': {'ZKL'},
        'nke_ball.csv': {'NKE'},
        'nke_roller.csv': {'NKE'},
        'krw.csv': {'KRW'},
        'krw_cylindrical.csv': {'KRW'},
        'lyc_ball.csv': {'LYC'},
        'lyc_self_aligning.csv': {'LYC'},
        'lyc_angular.csv': {'LYC'},
        'lyc_tapered.csv': {'LYC'},
        'lyc_multirow_tapered.csv': {'LYC'},
        'lyc_cylindrical.csv': {'LYC'},
        'lyc_flanged_double_row.csv': {'LYC'},
        'lyc_four_row_cylindrical.csv': {'LYC'},
        'lyc_needle.csv': {'LYC'},
        'lyc_four_point.csv': {'LYC'},
        'lyc_spherical.csv': {'LYC'},
        'lyc_thrust_ball.csv': {'LYC'},
        'lyc_thrust_ball_variants.csv': {'LYC'},
        'lyc_thrust_cylindrical.csv': {'LYC'},
        'lyc_thrust_tapered.csv': {'LYC'},
        'lyc_thrust_spherical.csv': {'LYC'},
    }
    for filename, brands in catalogs.items():
        for row in read_rows(root / 'data' / filename):
            if row.keys() != set(fields):
                raise ValueError(f'Unexpected catalog columns in {filename}')
            if row['status'] != 'Catalog-derived' or not row['source'] or not row['url'].startswith('https://'):
                raise ValueError(f"Missing catalog provenance in {filename}: {key(row)}")
            if row['brand'] not in brands or not row['code'].strip() or key(row) in records:
                raise ValueError(f"Invalid or duplicate designation in {filename}: {key(row)}")
            records[key(row)] = row
    return list(records.values()),alternate
rows,alternate=build_catalog()
seed='const SEED = '+json.dumps(rows,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+';'
seed+='\nconst ALTERNATE = '+json.dumps(alternate,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+';'
html=(src/'index.html').read_text(encoding='utf-8')
for tag,content in {'STYLE':(src/'style.css').read_text(encoding='utf-8'), 'ENGINE':(src/'engine.js').read_text(encoding='utf-8'), 'CATALOG':(src/'catalog.js').read_text(encoding='utf-8'), 'SEED':seed, 'APP':(src/'app.js').read_text(encoding='utf-8')}.items():
    html=html.replace('/*'+tag+'*/',content)
(root/'dist').mkdir(exist_ok=True)
(root/'dist/BearingWorkbench.html').write_text(html,encoding='utf-8',newline='\n')
with (root/'dist/catalog.csv').open('w',encoding='utf-8',newline='') as f:
    w=csv.DictWriter(f,fieldnames=fields);w.writeheader();w.writerows(rows)
shutil.copyfile(root/'dist/BearingWorkbench.html',root/'launcher/BearingWorkbench.html')
print(f'Built dist/BearingWorkbench.html with {len(rows):,} unique records and {len(alternate)} alternate source records.')
