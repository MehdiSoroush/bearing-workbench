# Catalog provenance — v0.4.0

## Data sources and row counts

| Brand | Active designations | Source |
|---|---:|---|
| SKF | 3,911 | SKF Rolling bearings, PUB BU/P1 17000/1 EN, October 2018; authorized catalog extraction |
| JTEKT / Koyo | 6 | Individual manufacturer product pages |
| NTN | 3,627 | NTN 2203E and individual product pages |
| NSK | 2,492 | NSK E1103c, E1237d and individual product pages |
| Timken | 4 | Individual manufacturer product pages |
| FAG | 3 | Schaeffler medias individual product sheets |
| NACHI | 2 | B2100E-4, individual catalog rows |
| INA | 1 | Schaeffler medias individual product sheet |
| Total | 10,046 | 17 distinct bearing family labels |

## SKF original source
The project incorporates a pre-existing extraction of the SKF catalog identified above. The supplied extraction was not independently recreated by this project and is preserved byte-for-byte. The original source file SHA-256 is `02cf19811338630fe032e7886ea29e81e84a83b10df02a13821cbac323809d19`. All 3,911 records are preserved, including source edition, printed page, PDF page, load ratings, dimensions, speeds and mass. Data status: Catalog-derived. This indicates source lineage; it is not a claim that every extracted numerical value was individually checked against the PDF.

Original catalog: https://www.skf.com/binaries/pub12/Images/0901d196802809de-Rolling-bearings---17000_1-EN_tcm_12-121486.pdf

## NTN 2203E

The file `data/ntn.csv` contains 3,622 designations from NTN *Ball and Roller Bearings*. Each URL points to the PDF page in the corresponding section. Dimensions are in mm, basic ratings in kN and speeds in rpm.

| Section | Family | Added |
|---|---|---:|
| [B02](https://www.ntnglobal.com/en/products/catalog/pdf/2203E_b02.pdf) | Deep groove ball | 711 |
| [B04](https://www.ntnglobal.com/en/products/catalog/pdf/2203E_b04.pdf) | Angular contact ball | 192 |
| [B05](https://www.ntnglobal.com/en/products/catalog/pdf/2203E_b05.pdf) | Self-aligning ball | 157 |
| [B06](https://www.ntnglobal.com/en/products/catalog/pdf/2203E_b06.pdf) | Cylindrical roller | 1,146 |
| [B07](https://www.ntnglobal.com/en/products/catalog/pdf/2203E_b07.pdf) | Tapered roller | 882 |
| [B08](https://www.ntnglobal.com/en/products/catalog/pdf/2203E_b08.pdf) | Spherical roller | 534 |

The extraction expands populated variant columns for shields, seals, grooves, retaining rings and cylindrical roller rib configurations. Tapered roller sets use total width T. Angular contact ratings apply to single bearings. Cage-dependent cylindrical roller speeds remain blank. The default speed screen therefore excludes these rows. The dataset omits ambiguous rows and does not establish current availability.

The five existing NTN product-page entries retain priority. For example, the open 6205 uses the NTN Americas rating of 15.2 kN. The 2203E table lists 15.5 kN for the corresponding series. Variants from that table retain its rating. Confirm the exact product edition before comparing ratings.

## NSK catalog tables

The file `data/nsk.csv` contains 2,488 designations. Four existing NSK product records remain unchanged and take precedence over overlapping catalog entries.

| Family | Added |
|---|---:|
| Deep groove ball, including miniature bearings | 820 |
| Spherical roller | 494 |
| Tapered roller, metric | 292 |
| Tapered roller, inch series | 292 |
| Cylindrical roller, EM series | 207 |
| Self-aligning ball | 156 |
| Angular contact ball | 114 |
| Double row angular contact ball | 62 |
| Four-point contact ball | 51 |

[NSK E1103c, Part C](https://www.nsk.com/content/dam/nsk/common/catalogs/ctrgPdf/bearings/e1103c_partc.pdf) supplies the ball, spherical roller and tapered roller tables. [NSK E1237d](https://www.nsk.com/content/dam/nsk/common/catalogs/ctrgPdf/bearings/e1237d.pdf) supplies the EM cylindrical roller series. The links identify the catalog documents. Locate a row by family and designation within the document.

Load ratings are converted from N to kN. Designations omit typographic spaces and table markers. Inch-series sets use the inner/outer ring designation and total width T in mm. Miniature shielded bearings use the corresponding shielded width. Each EM configuration uses a populated NU, NJ or NUP column. Single-row angular contact ratings apply to individual bearings.

Ambiguous or conflicting designations were excluded. Missing speeds remain blank, including deep groove DD and DDU limits where the seal-specific value requires confirmation. The default speed screen excludes records without an applicable limit. Verify the suffix, cage, operating conditions and current manufacturer data before selection.

## Source-link examples
The separate source-linked dataset is recorded in `data/seed.csv` with row-specific public OEM sources, accessed 28 December 2026. Data status: Source-linked. Unknown values remain blank. Two NACHI entries omit speed limits because the lubricant-specific column interpretation has not been confirmed. All listed Timken C1 ratings are for one million revolutions.

Four SKF overlaps (6205, 6305, 22212 E and W 6305) agree on the primary dimensions and C/C0 ratings. The 2018 catalog baseline takes precedence without modification. The alternative values and manufacturer product-page URLs remain available in the seed dataset and application bearing-details panel; the duplicate source observations do not inflate the searchable designation count or create duplicate screening candidates. Mass and family-label differences are not forcibly reconciled across editions.

## Expansion and use
The bundled SKF catalog covers 13 selected families and is not an exhaustive manufacturer catalog. NTN and NSK coverage is partial. Five additional brands have selected examples. Additional bulk imports require their own rights review and extraction audit. Manufacturer names and products are identified for reference only; no endorsement is implied. Verify current data, correct bearing suffix and rating context for any actual machine engineering work.
