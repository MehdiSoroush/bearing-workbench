"""Conservative engineering view of source-preserved catalogue observations."""
from math import pi


def reviewed_catalog(rows):
    """Keep the archival rows unchanged; annotate or withhold suspect optional fields."""
    reviewed = []
    for raw in rows:
        row = dict(raw)
        identity = (row['brand'], row['code'])
        notes = []
        if identity == ('URB', '72830CMA'):
            if tuple(float(row[k]) for k in ('d', 'D', 'B', 'mass')) != (150, 190, 24, 3.363):
                raise ValueError('URB 72830CMA audit observation changed; reassessment required')
            row['mass'] = ''
            notes.append('Catalogue audit: printed mass 3.363 kg (p. 145) withheld; exceeds nominal solid steel annular envelope (2.012 kg). Manufacturer confirmation required.')
        elif row['mass']:
            d, D, B, mass = (float(row[k]) for k in ('d', 'D', 'B', 'mass'))
            envelope = pi * (D*D-d*d) * B / 4 * 7.85e-6
            if mass > 1.05 * envelope:
                notes.append('Catalogue audit: reported mass exceeds 105% of the nominal steel annular envelope; verify assembly geometry and mass with the manufacturer.')
        if identity == ('LYC', '306/22'):
            if (float(row['grease']), float(row['oil'])) != (7500, 1000):
                raise ValueError('LYC 306/22 audit observation changed; reassessment required')
            row['grease'] = row['oil'] = ''
            notes.append('Catalogue audit: printed grease/oil limits 7500/1000 rpm (printed pp. 303–304) withheld pending manufacturer confirmation. No replacement speed inferred.')
        elif row['grease'] and row['oil'] and float(row['grease']) > float(row['oil']):
            notes.append('Catalogue audit: grease limit exceeds oil limit; reported values retained pending manufacturer confirmation.')
        if notes:
            row['note'] = ' '.join(filter(None, [row['note'], *notes]))
        reviewed.append(row)
    return reviewed
