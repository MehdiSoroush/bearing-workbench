#!/usr/bin/env python3
"""Build a self-contained offline HTML artifact with no external dependencies."""
from html import escape
from catalog_audit import reviewed_catalog
from pathlib import Path
from urllib.parse import urldefrag
import csv, json, re, shutil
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
        # Retain the source extraction and apply only documented, exact-record corrections.
        if r['code'] in {'NJ 410', 'NU 410'}:
            if r['d'] != '110.0': raise ValueError('Unexpected SKF 410 source bore')
            r['d'] = '50.0'
            r['note'] += ' Bore corrected from 110 to 50 mm against SKF cylindrical roller table; see provenance.'
        elif r['code'] == 'C 5915-2CS5V/GEM9':
            if r['mass'] != '3.9': raise ValueError('Unexpected SKF CARB source mass')
            r['mass'] = ''
            r['note'] += ' Published mass 3.9 kg withheld: exceeds the solid steel annular envelope; confirmation required.'
        elif r['code'] in {'22205 E', '22205 EK'}:
            if r['mass'] != '0.26': raise ValueError('Unexpected SKF 22205 source mass')
            r['mass'] = {'22205 E': '0.174', '22205 EK': '0.171'}[r['code']]
            r['note'] += ' Mass updated from 0.26 kg using the exact current SKF product page; other fields retain the 2018 edition. See provenance.'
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
        'lyc_track_roller.csv': {'LYC'},
        'lyc_stud_track_roller.csv': {'LYC'},
        'lyc_spherical_plain.csv': {'LYC'},
        'lyc_thin_section.csv': {'LYC'},
        'lyc_metric_double_row_tapered.csv': {'LYC'},
        'lyc_inch_double_row_tapered.csv': {'LYC'},
        'lyc_nnf.csv': {'LYC'},
        'lyc_long_cylindrical.csv': {'LYC'},
        'lyc_large_bore_angular.csv': {'LYC'},
        'lyc_self_aligning_archived.csv': {'LYC'},
        'lyc_one_way.csv': {'LYC'},
        'lyc_self_aligning_online.csv': {'LYC'},
        'ina_yoke_track_rollers.csv': {'INA'},
        'ina_stud_track_rollers.csv': {'INA'},
        'ina_axial_cylindrical_rollers.csv': {'INA'},
        'ina_combined_needle_rollers.csv': {'INA'},
        'ina_full_complement_yoke_rollers.csv': {'INA'},
        'urb_deep_groove.csv': {'URB'},
        'urb_self_aligning.csv': {'URB'},
        'urb_angular.csv': {'URB'},
        'urb_angular_pairs.csv': {'URB'},
        'urb_cylindrical.csv': {'URB'},
        'urb_cylindrical_166_171.csv': {'URB'},
        'urb_cylindrical_172_177.csv': {'URB'},
        'urb_cylindrical_178_183.csv': {'URB'},
        'urb_cylindrical_184_189.csv': {'URB'},
        'urb_cylindrical_190_195.csv': {'URB'},
        'urb_cylindrical_196_201.csv': {'URB'},
        'urb_cylindrical_202_207.csv': {'URB'},
        'urb_full_complement_208_213.csv': {'URB'},
        'urb_full_complement_214_219.csv': {'URB'},
        'urb_full_complement_220_225.csv': {'URB'},
        'urb_full_complement_226_231.csv': {'URB'},
        'urb_full_complement_232_237.csv': {'URB'},
        'urb_full_complement_238_243.csv': {'URB'},
        'urb_full_complement_244_249.csv': {'URB'},
        'urb_cylindrical_250_255.csv': {'URB'},
        'urb_cylindrical_256_261.csv': {'URB'},
        'urb_cylindrical_262_263.csv': {'URB'},
        'urb_tapered_290_293.csv': {'URB'},
        'urb_tapered_294_297.csv': {'URB'},
        'urb_tapered_298_299.csv': {'URB'},
        'urb_tapered_302_305.csv': {'URB'},
        'urb_tapered_306_309.csv': {'URB'},
        'urb_tapered_310_311.csv': {'URB'},
        'urb_spherical_320_323.csv': {'URB'},
        'urb_spherical_324_327.csv': {'URB'},
        'urb_spherical_328_331.csv': {'URB'},
        'urb_spherical_332_335.csv': {'URB'},
        'urb_spherical_336_339.csv': {'URB'},
        'urb_spherical_340_343.csv': {'URB'},
        'urb_spherical_344_347.csv': {'URB'},
        'urb_spherical_348_351.csv': {'URB'},
        'urb_spherical_352_355.csv': {'URB'},
        'urb_spherical_356_359.csv': {'URB'},
        'urb_spherical_360_363.csv': {'URB'},
        'urb_spherical_364_367.csv': {'URB'},
        'urb_spherical_368_371.csv': {'URB'},
        'urb_spherical_372_375.csv': {'URB'},
        'urb_spherical_376_379.csv': {'URB'},
        'urb_spherical_380_383.csv': {'URB'},
        'urb_spherical_384_391.csv': {'URB'},
        'urb_spherical_392_397.csv': {'URB'},
        'urb_thrust_ball_450_453.csv': {'URB'},
        'urb_thrust_ball_454_465.csv': {'URB'},
        'urb_thrust_466_495.csv': {'URB'},
        'urb_double_row_272_279.csv': {'URB'},
        'urb_thrust_audit_447_464_469.csv': {'URB'},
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
def render_catalog_references(rows):
    path = root / 'docs/CATALOG_REFERENCES.md'
    sections = []
    cited = set()
    for line in path.read_text(encoding='utf-8').splitlines()[1:]:
        if not line:
            continue
        if line.startswith('## '):
            sections.append((line[3:], []))
            continue
        match = re.fullmatch(r'- \[([^\]]+)\]\((https://[^\s)]+)\)', line)
        if not match or not sections:
            raise ValueError(f'Invalid reference in {path.name}: {line}')
        title, url = match.groups()
        if url in cited:
            raise ValueError(f'Duplicate reference in {path.name}: {url}')
        cited.add(url)
        sections[-1][1].append(
            f'<li><a href="{escape(url)}" target="_blank" rel="noopener">{escape(title)}</a></li>'
        )

    source_urls = {urldefrag(row['url']).url for row in rows if row['status'] == 'Catalog-derived'}
    sources_with_citations = {urldefrag(url).url for url in cited}
    missing = source_urls - sources_with_citations
    if missing:
        raise ValueError(f'Unlisted catalogue sources in {path.name}: ' + ', '.join(sorted(missing)))
    return '\n'.join(f'<h2>{escape(title)}</h2>\n<ul>' + '\n'.join(links) + '</ul>'
                     for title, links in sections)


rows,alternate=build_catalog()
reviewed=reviewed_catalog(rows)
seed='const SEED = '+json.dumps(reviewed,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+';'
seed+='\nconst ALTERNATE = '+json.dumps(alternate,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+';'
html=(src/'index.html').read_text(encoding='utf-8')
for tag,content in {'STYLE':(src/'style.css').read_text(encoding='utf-8'), 'ENGINE':(src/'engine.js').read_text(encoding='utf-8'), 'CATALOG':(src/'catalog.js').read_text(encoding='utf-8'), 'REFERENCES':render_catalog_references(rows), 'SEED':seed, 'APP':(src/'app.js').read_text(encoding='utf-8'), 'I18N':(src/'i18n.js').read_text(encoding='utf-8')}.items():
    html=html.replace('/*'+tag+'*/',content)
(root/'dist').mkdir(exist_ok=True)
(root/'dist/BearingWorkbench.html').write_text(html,encoding='utf-8',newline='\n')
with (root/'dist/catalog.csv').open('w',encoding='utf-8',newline='') as f:
    w=csv.DictWriter(f,fieldnames=fields);w.writeheader();w.writerows(rows)
with (root/'dist/catalog_reviewed.csv').open('w',encoding='utf-8',newline='') as f:
    w=csv.DictWriter(f,fieldnames=fields);w.writeheader();w.writerows(reviewed)
shutil.copyfile(root/'dist/BearingWorkbench.html',root/'launcher/BearingWorkbench.html')
print(f'Built dist/BearingWorkbench.html with {len(rows):,} unique records and {len(alternate)} alternate source records.')
