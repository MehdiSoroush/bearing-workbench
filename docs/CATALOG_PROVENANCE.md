# Catalog provenance — v0.6.0

## Data sources and row counts

| Brand | Active designations | Source |
|---|---:|---|
| JTEKT / Koyo | 4,135 | BS004EN and six product pages |
| NACHI | 4,026 | B2100E-4, including two individually sourced records |
| SKF | 3,911 | SKF Rolling bearings, PUB BU/P1 17000/1 EN, October 2018 |
| NTN | 3,627 | NTN 2203E and individual product pages |
| FAG | 3,062 | Schaeffler HR 1 (2006) and three individual product sheets |
| NSK | 2,492 | NSK E1103c, E1237d and individual product pages |
| Timken | 2,234 | Four product catalogs and four product pages |
| INA | 542 | Schaeffler HR 1 (2006) and one individual product sheet |
| Total | 24,029 | 22 distinct bearing family labels |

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

## Schaeffler HR 1 (2006)

The file `data/hr1.csv` contains 3,059 FAG and 541 INA designations from the 2006 edition of *Rolling Bearings*. The three FAG and one INA product-sheet entries in `data/seed.csv` retain their original values. The links below identify archived copies of the manufacturer publication.

| Source | Printed pages used | Records |
|---|---:|---:|
| [HR 1, first volume](https://7000765.fs1.hubspotusercontent-na1.net/hubfs/7000765/Knowledge%20Base/INA/INA%20Roller%20Bearings.pdf) | 196–495 | 2,694 |
| [HR 1, second volume](https://mir-podshipnikov.info/upload/pdf/schaeffler/obsshij-katalog-ina-chast-2.pdf) | 502–689 | 906 |

The `page` field identifies the printed page containing the designation. For tables that span two facing pages, the load ratings or speeds continue on the next page. PDF page indices are left blank because pagination differs between the archived files.

| Brand | Bearing group | Designations |
|---|---|---:|
| FAG | Deep groove ball, single and double row | 528 |
| FAG | Angular contact ball, single and double row | 319 |
| FAG | Angular contact spindle ball | 538 |
| FAG | Four-point contact ball | 57 |
| FAG | Self-aligning ball | 170 |
| FAG | Cylindrical roller, single and double row | 495 |
| FAG | Tapered roller, metric and inch series | 271 |
| FAG | Barrel roller | 78 |
| FAG | Spherical roller | 603 |
| INA | Low friction cylindrical roller | 38 |
| INA | Full complement cylindrical roller | 278 |
| INA | Needle roller | 195 |
| INA | Combined needle roller and angular contact ball | 30 |

### Interpretation and checks

- The extraction joins designation and rating rows in printed order within each table. Ambiguous designations and conflicting dimensions were excluded. The bore refers to the bearing inner ring. Needle roller assemblies with only a raceway diameter were excluded.
- Dimensions are in mm. Tapered roller entries use the overall mounting width T. Ratings in N were divided by 1,000 to obtain kN. Masses in g were divided by 1,000 to obtain kg.
- Limiting speed (nG) and reference speed (nB) occupy separate columns. The grease and oil columns retain lubricant-specific speeds where published.
- The 30 combined NKIA and NKIB records use radial C, C0 and Pu. Notes give the axial ratings, axial fatigue load limit and direction of axial load support. All 30 rows were checked against the paired tables on pages 688–689.
- A comparison with the mass of a solid steel annulus and related series identified 18 questionable masses. Those fields remain blank and carry a record-level note. No replacement masses were estimated.

The catalog reflects its publication date. Confirm current suffixes, ratings and operating limits against the exact product before selection.

## JTEKT / Koyo, NACHI and Timken

The following counts cover the 10,383 records added in version 0.6.0. The twelve existing product records for these brands remain in `data/seed.csv` and take precedence over overlapping catalog entries.

| Family | JTEKT / Koyo | NACHI | Timken |
|---|---:|---:|---:|
| Angular contact ball | 313 | 168 | — |
| Cylindrical roller | 721 | 721 | 190 |
| Deep groove ball | 915 | 1,112 | 767 |
| Double row angular contact ball | 110 | 184 | — |
| Double row cylindrical roller | 102 | 82 | 57 |
| Double row deep groove ball | 16 | — | — |
| Full complement cylindrical roller | — | — | 37 |
| Matched angular contact ball pair | 717 | 498 | — |
| Self-aligning ball | 128 | 155 | — |
| Spherical roller | 585 | 625 | 180 |
| Tapered roller | 252 | 238 | 999 |
| Tapered roller (metric) | 270 | 241 | — |
| Total additions | 4,129 | 4,024 | 2,230 |

### JTEKT / Koyo

The two files `data/koyo_ball.csv` and `data/koyo_roller.csv` contain 2,199 ball bearing and 1,930 roller bearing records from [Koyo Ball & Roller Bearings, BS004EN, section B](https://koyo.jtekt.co.jp/en/support/catalog-download/uploads/catbs004en_b.pdf). Page ranges use the printed B series. The [Japanese BS004 catalog](https://koyo.jtekt.co.jp/support/catalog-download/uploads/catbs004ja_b.pdf) served as a second transcription for checking designation, outside diameter, width and basic ratings.

- The open, shielded and sealed deep groove bearing tables distinguish grease speeds for ZZ, 2RU, 2RD and 2RS variants. Oil speeds apply only to the configurations specified in the table.
- Single and paired angular contact bearings use the machined-cage ratings. The matched pair table gives overall width B1. The single-row cylindrical roller table also specifies a machined cage. The speed fields for these cage-dependent rows remain blank.
- Single-row tapered roller bearings use the total mounting width T. Where cone and cup numbers are listed separately, a slash joins them in the order inner ring / outer ring.

### NACHI

The file `data/nachi.csv` contains 4,024 records from [NACHI Ball & Roller Bearings, B2100E-4](https://www.nachi.de/media/2014_-04-01_no-b2100e-4_brg_bearings-main-catalogue_bro_en_web.pdf). The printed spread appears in the page field. Additional copies of B2100E-4 hosted by [Tri-State Bearing](https://www.tristate-bearing.com/ASSETS/DOCUMENTS/CMS/EN/BrandsCatalogPdf/Ball%26Roller-Bearings.pdf) and [Ložiska Chomutov](https://loziska-chomutov.cz/wp-content/uploads/2019/10/nachi_ball_roller_bearings_catalogue_b2100e-4_.pdf) provided a second reading of the tables. Copies of the same publication support transcription checks only.

- Load ratings printed in N were divided by 1,000. The inch-series tapered roller tables already give ratings in kN.
- The cylindrical roller tables share the numerical designation across labeled type columns. Only populated type positions were expanded. The manufacturer-specific series suffix was retained. Single-row cylindrical roller speeds depend on the cage and remain blank.
- Single and duplex angular contact ratings occupy separate columns. The duplex mounting diagrams identify the complete pair width as 2B. Each pair was checked against its single bearing designation.
- Grease speeds for NSE and 2NSE contact seals use the corresponding contact seal column. Unresolved lubricant-specific fields remain blank.

### Timken

The file `data/timken.csv` contains 2,230 records. The printed page and catalog title identify the source table.

| Catalog | Printed pages used | Records | Interpretation |
|---|---:|---:|---|
| [Deep Groove Ball Bearing Catalog 10857](https://www.timken.com/wp-content/uploads/2022/05/Deep-Groove-Ball-Bearing-Catalog_10857.pdf) | 21–29 | 767 | Base numbers and individual features marked as available |
| [Tapered Roller Bearing Catalog](https://engineering.timken.com/wp-content/uploads/2025/05/Timken-Tapered-Roller-Bearing-Catalog_2024-05.pdf) | 82–198 | 999 | Single-row TS assemblies, inner and outer ring numbers, overall width T |
| [Cylindrical Roller Bearing Catalog](https://engineering.timken.com/wp-content/uploads/2023/07/Timken-Cylindrical-Roller-Bearing-Catalog.pdf) | 58–80 | 284 | Single-row ISO, full complement and double-row bearings |
| [Spherical Roller Bearing Catalog](https://engineering.timken.com/wp-content/uploads/2025/03/Spherical-Roller-Bearing-Catalog_2024-09.pdf) | 56–82 | 180 | Base numbers with the reported cage type in the note |

The deep groove tables identify 464 individual closure or snap-ring variants in this extraction. Each suffix corresponds to a marked feature on its own row. Combinations of feature columns were excluded. Open-bearing speeds were withheld for those variants. Confirm availability and the full ordering specification with Timken.

The tapered roller tables report C1 in N for one million revolutions. The database uses C1 divided by 1,000. C90 and Ca90 use a different rating basis and are excluded from the life input. Conversion checks compared metric dimensions with the inch columns and load ratings with the corresponding lbf columns. The cylindrical roller tables put static C0 before dynamic C1. The application stores each value by its rating type. Thermal speed ratings remain separate from permissible operating limits. Spherical roller entries use the explicit limiting speed where available.

### Acceptance checks

The extraction excluded unresolved duplicate identities, conflicting readings and implausible dimensions. For the new Koyo and NACHI rows, the review compared the principal dimensions with another manufacturer's corresponding series or ring pair. Catalog loads were taken from the named manufacturer. The review did not transfer another manufacturer's ratings or establish interchangeability. Unconfirmed optional values remain blank.

Of the new records, 5,660 have a limiting speed or at least one lubricant-specific speed. The other 4,723 are available for lookup and comparison. Default screening requires an applicable speed limit for the selected mode.

## Source-link examples
The separate source-linked dataset is recorded in `data/seed.csv` with row-specific public OEM sources, accessed 28 December 2026. Data status: Source-linked. Unknown values remain blank. Two NACHI entries omit speed limits because the lubricant-specific column interpretation has not been confirmed. All listed Timken C1 ratings are for one million revolutions.

Four SKF overlaps (6205, 6305, 22212 E and W 6305) agree on the primary dimensions and C/C0 ratings. The 2018 catalog baseline takes precedence without modification. The alternative values and manufacturer product-page URLs remain available in the seed dataset and application bearing-details panel; the duplicate source observations do not inflate the searchable designation count or create duplicate screening candidates. Mass and family-label differences are not forcibly reconciled across editions.

## Expansion and use
The bundled SKF catalog covers 13 selected families and is not an exhaustive manufacturer catalog. Coverage remains partial for all eight manufacturers. Additional bulk imports require their own rights review and extraction audit. Manufacturer names and products are identified for reference only; no endorsement is implied. Verify current data, correct bearing suffix and rating context for any actual machine engineering work.
