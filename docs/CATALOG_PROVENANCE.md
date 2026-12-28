# Catalog provenance — v0.2.0

## Data sources and row counts

| Brand | Active designations | Source |
|---|---:|---|
| SKF | 3,911 | SKF Rolling bearings, PUB BU/P1 17000/1 EN, October 2018; authorized catalog extraction |
| JTEKT / Koyo | 6 | Individual manufacturer product pages |
| NTN | 5 | Individual manufacturer product pages |
| NSK | 4 | Individual manufacturer product pages |
| Timken | 4 | Individual manufacturer product pages |
| FAG | 3 | Schaeffler medias individual product sheets |
| NACHI | 2 | B2100E-4, individual catalog rows |
| INA | 1 | Schaeffler medias individual product sheet |
| Total | 3,936 | 14 distinct bearing family labels |

## SKF original source
The project incorporates a pre-existing extraction of the SKF catalog identified above. The supplied extraction was not independently recreated by this project and is preserved byte-for-byte. The original source file SHA-256 is `02cf19811338630fe032e7886ea29e81e84a83b10df02a13821cbac323809d19`. All 3,911 records are preserved, including source edition, printed page, PDF page, load ratings, dimensions, speeds and mass. Data status: Catalog-derived. This indicates source lineage; it is not a claim that every extracted numerical value was individually checked against the PDF.

Original catalog: https://www.skf.com/binaries/pub12/Images/0901d196802809de-Rolling-bearings---17000_1-EN_tcm_12-121486.pdf

## Source-link examples
The separate source-linked dataset is recorded in `data/seed.csv` with row-specific public OEM sources, accessed 28 December 2026. Data status: Source-linked. Unknown values remain blank. Two NACHI entries omit speed limits because the lubricant-specific column interpretation has not been confirmed. All listed Timken C1 ratings are for one million revolutions.

Four SKF overlaps (6205, 6305, 22212 E and W 6305) agree on the primary dimensions and C/C0 ratings. The 2018 catalog baseline takes precedence without modification. The alternative values and manufacturer product-page URLs remain available in the seed dataset and application bearing-details panel; the duplicate source observations do not inflate the searchable designation count or create duplicate screening candidates. Mass and family-label differences are not forcibly reconciled across editions.

## Expansion and use
The bundled SKF catalog covers 13 selected families and is not an exhaustive manufacturer catalog. Other manufacturers currently have limited coverage. Additional bulk imports require their own rights review and extraction audit. Manufacturer names and products are identified for reference only; no endorsement is implied. Verify current data, correct bearing suffix and rating context for any actual machine engineering work.
