# Catalog provenance — v0.45.1

The [catalogue references](CATALOG_REFERENCES.md) give the linked bibliography for the data below and for the app. Individual rows retain their source links.

## Data sources and row counts

| Brand | Active designations | Source |
|---|---:|---|
| RKB | 4,829 | RKB Bearing Catalogue |
| LYC | 3,884 | Bearings General Catalogue, 2016, archived D-series edition and online catalogue |
| KRW | 1,880 | KRW Bearings Delivery Programme, 2006 edition |
| NKE | 3,208 | NKE General Catalogue 2018/10 |
| ZKL | 3,352 | ZKL Rolling Bearings, 2012 edition |
| JTEKT / Koyo | 4,135 | BS004EN and six product pages |
| NACHI | 4,026 | B2100E-4, including two individually sourced records |
| SKF | 3,911 | SKF Rolling bearings, PUB BU/P1 17000/1 EN, October 2018 |
| NTN | 3,627 | NTN 2203E and individual product pages |
| FAG | 3,062 | Schaeffler HR 1 (2006) and three individual product sheets |
| NSK | 2,492 | NSK E1103c, E1237d and individual product pages |
| Timken | 2,234 | Four product catalogs and four product pages |
| IKO | 639 | Needle Roller Bearings and Crossed Roller Bearings |
| INA | 854 | Schaeffler HR 1 (2006), INA TPI 108 (2000) and one individual product sheet |
| THK | 195 | Cross-Roller Ring, 515-1E |
| URB | 1711 | URB General Rolling Bearings v.15_2019 |
| Total | 44,039 | 49 distinct bearing family labels |

## SKF original source
The project incorporates a pre-existing extraction of the SKF catalog identified above. The supplied extraction was not independently recreated by this project and is preserved byte-for-byte. The original source file SHA-256 is `02cf19811338630fe032e7886ea29e81e84a83b10df02a13821cbac323809d19`. All 3,911 source records are retained. The normalized catalogue applies the three documented field-level exceptions below. Data status: Catalog-derived. This indicates source lineage; it is not a claim that every extracted numerical value was individually checked against the PDF.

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

### INA yoke-type track rollers

`data/ina_yoke_track_rollers.csv` adds 23 caged NATR and 22 full-complement NATV designations from [INA TPI 108, September 2000, printed page 9](https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/tpi/downloads_8/tpi108_gb_gb.pdf#page=11). The 26 PP designations use the contact-seal column. The other 19 designations use the gap-seal column. The document supplies separate approximate masses for the two seal types in grams. The build stores those masses in kilograms.

The drawings identify d as the shaft bore and B as overall mounting width. The narrower outer ring width C appears in the note. The normalized C, C0 and Pu fields store the table’s radial track-roller ratings and fatigue limit in kN. The grease field stores the footnoted speed for continuous operation with grease. Verify permissible track load separately. The gap-sealed column prints NATR 12 twice with different data. The row paired with NATR 12 PP supplies NATR 12. The duplicate cell paired with NATV 12 PP remains excluded while the expressly identified NATV 12 PP is retained.

### INA stud-type track rollers

`data/ina_stud_track_rollers.csv` joins the facing dimension and rating tables in [INA TPI 108, September 2000, printed pages 12–15](https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/tpi/downloads_8/tpi108_gb_gb.pdf#page=14). It contains 24 caged KR, 14 eccentric-collar KRE and 14 full-complement KRV designations. The two PP SK variants retain their explicit designations and catalogue lubrication restriction.

The table gives stud diameter d1 and overall length B. The record note gives the outer ring width C and, for KRE, the eccentric-collar diameter de, width Be and eccentricity e. The normalized C, C0 and Pu fields store radial track-roller ratings and fatigue limits in kN. The grease field stores the footnoted speed for continuous operation with grease. The mass is converted from grams to kilograms, using the separate mass column for KRE. Verify permissible track load separately. Stud-type track rollers are available for catalogue lookup and export.

### INA axial cylindrical roller bearings

`data/ina_axial_cylindrical_rollers.csv` joins four facing table spreads in [Schaeffler HR 1, printed pages 766–773](https://handel.pro/content/catalog/acb0603d-3d4d-49a0-acd8-a4dd829d6936/EN/Axialcylindrica-1.pdf#page=7). It contains 34 series 811 and 29 series 812 single-row assemblies, and 19 series 893 and 24 series 894 double-row assemblies. The designation and mass come from the complete bearing columns.

The normalized d, D and B fields use shaft-washer bore d, housing-washer outside diameter D and overall thrust assembly height T. The basic axial ratings Ca and C0a and the fatigue load limit Cua are converted from N to kN. The reference field retains nB and the oil field retains nG. Per [the lubrication guidance, printed page 764](https://handel.pro/content/catalog/acb0603d-3d4d-49a0-acd8-a4dd829d6936/EN/Axialcylindrica-1.pdf#page=5), the grease field takes 25% of nG, including fractional rpm. The generic limiting field is blank.

### INA combined needle roller bearings

`data/ina_combined_needle_rollers.csv` joins three facing spreads in [Schaeffler HR 1, printed pages 682–687](https://mir-podshipnikov.info/upload/pdf/schaeffler/obsshij-katalog-ina-chast-2.pdf#page=182). It contains 18 NX, 26 NKX and 18 NKXR designations. NX and NKX have axial deep groove ball components. NKXR has an axial cylindrical roller component. The variants use individual published masses when supplied. NX uses the common mass column.

The geometry fields store shaft raceway diameter Fw, housing fit diameter D and overall width C. The note records the axial section clearance diameter D1 or D2 where tabulated for that variant, and the recommended separate inner ring if listed. The numeric rating fields carry the radial Cr, C0r and Cur. The note preserves the axial Ca, C0a and Cua in kN.

The oil variants use the printed oil limit. The grease variants use 60% of the table speed as specified in [the manufacturer’s design guidance](https://mir-podshipnikov.info/upload/pdf/schaeffler/obsshij-katalog-ina-chast-2.pdf#page=176). NKXR retains the separate reference speed. These assemblies are available in the catalogue and export. Bore comparison, lubricant calculator transfer and single-component life estimates require a different geometry or rating basis.

### INA full-complement yoke track rollers

`data/ina_full_complement_yoke_rollers.csv` contains 18 NUTR, 18 PWTR-2RS and 11 NNTR-2ZL designations from [Schaeffler HR 1, printed pages 865–867](https://mir-podshipnikov.info/upload/pdf/schaeffler/obsshij-katalog-ina-chast-2.pdf#page=365). The mounting dimensions use bore d, outside diameter D and overall width B. The note preserves the outer ring width C, seal type and the NNTR crown radius where stated. NUTR and PWTR masses are converted from grams to kilograms. NNTR masses are published in kilograms.

The normalized fields use the radial track roller ratings Crw and C0rw in kN. The note records the separately tabulated permissible radial forces for NUTR and PWTR. The NNTR table supplies basic ratings without tabulating the fatigue load limit or permissible track forces. The speed field uses the [continuous grease speed basis on page 840](https://mir-podshipnikov.info/upload/pdf/schaeffler/obsshij-katalog-ina-chast-2.pdf#page=340). The PWTR-2RS-RR series is described in the chapter and requires exact designation-level data before import.

## URB single-row deep groove ball bearings

`data/urb_deep_groove.csv` covers the 60, 62 and 63 series with 15–50 mm bores from the [URB General Rolling Bearings catalogue v.15_2019, printed pages 94–100](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=94). The 85 designations include 31 open bearings, including eight TN variants, 27 shielded 2ZR variants and 27 sealed 2RSR variants. Catalogue suffixes follow the printed designation column.

The tables provide boundary dimensions in mm, basic radial ratings in kN, mass in kg and separate grease and oil limits in rpm. The shielded and sealed rows supply grease limits. The fatigue and reference speed fields are blank. The 23 mm-wide row on page 100 reads 62210 2RSR and is outside this batch. The retained 6210 2RSR has a 20 mm width.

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

## RKB, IKO and THK

The five files below contain 5,663 additional designations. Each row cites a printed page or spread in its source publication. The URLs open the corresponding publications. Ratings are in kN, dimensions in mm, mass in kg and speed in rpm.

| Data file | Entries | Coverage |
|---|---:|---|
| `rkb_ball.csv` | 1,054 | Deep groove, angular contact and four-point contact ball bearings |
| `rkb_roller.csv` | 2,256 | Cylindrical and single-row tapered roller bearings |
| `rkb_heavy.csv` | 1,519 | Multi-row tapered, spherical and toroidal roller bearings |
| `iko.csv` | 639 | 389 needle roller bearings with inner rings and 250 crossed roller bearings |
| `thk.csv` | 195 | RU, RB, RE, RAU and RA cross-roller rings, including selected USP and C variants |

### RKB

The [RKB Bearing Catalogue](https://www.rkbbearings.com/wp-content/uploads/2021/12/RKB_Bearing_Catalogue_EN.pdf) lists ratings and mounting details on facing pages. The data associates these tables by row, bore and designation. The tapered bearing width is the complete assembly dimension T. Where both unit systems appear, the metric dimensions take precedence. Rows with inconsistent unit conversions, conflicting designations or unresolved table alignment were excluded.

Where the alternative design column lists N, NJ and NUP alongside NU, each designation uses the common dimensions and radial ratings in that row. Mass and speed values are omitted for these alternatives. Verify flange arrangement, axial guidance and permissible axial loads separately. Bore suffixes and closures follow the designation tables.

The reference speed and limiting speed occupy separate fields. The closure footnote on pages 135–158 warns that actual speeds may be lower. Speed fields for these deep groove variants are blank. The separate shield and seal columns on pages 191–194 supply the limits for double row angular contact ZZ and 2RS bearings.

### IKO

[Needle Roller Bearings](https://ikont.com/api/directus-asset/107d9e26-d92e-40e9-80da-838001113b49?modified_on=1775854492930), section D, supplies the NA, TAFI, TRI, GTRI, BRI, NAF and NAFW entries. The bore is the inner ring diameter d. The width includes the wider inner ring where applicable. Open designs retain the tabulated oil speed and sealed NA designs retain the grease speed. The notes identify the associated inner ring. No grease limits were calculated from oil speed factors.

[Crossed Roller Bearings](https://ikont.com/api/directus-asset/0cd50e6b-5a8a-40ef-921b-21b50ae63abc?modified_on=1796152446187), pages J15–J28, provides individual rating columns for caged, separator and full complement constructions where applicable. Both IKO sources express basic load ratings in N. The catalog divides these values by 1,000. Mass values given in grams are converted to kg.

### THK

[Cross-Roller Ring, 515-1E](https://tech.thk.com/en/products/pdf/en_a18_022.pdf), pages A18-22 through A18-34, supplies radial ratings directly in kN. The small RAU series on A18-31 lists mass in grams. Each listed mounting variant uses the dimensions and ratings of its table row.

### Crossed roller applications

Both manufacturers tabulate radial load ratings. Use the manufacturer’s equivalent load procedure for axial loads and overturning moments. The generic life calculation accepts an externally determined equivalent load. It does not resolve applied moments, mounting stiffness or preload. See [THK nominal life and equivalent load](https://tech.thk.com/en/products/pdf/en_a18_010.pdf). All 445 crossed roller records lack a confirmed speed limit and are excluded from default speed screening.

## ZKL

The [ZKL Rolling Bearings catalog](https://www.zkl.cz/getmedia/0c3989ae-e08c-4da0-958b-dab059fe394b/ZKL_ROLLING_BEARINGS.pdf.aspx?ext=.pdf) describes the product range at the end of 2012. Its PDF has 644 pages; SHA-256 `728d91e188a5bdbb1bf54fffef169a9e0c536f04d3d4e2d711d4752de68c40a0`. The two normalized files contain 1,095 ball-bearing and 2,257 roller-bearing records. Each record identifies the printed facing pages and first PDF page. The extraction covers selected radial sections 12.1–12.6 and 12.10, not the complete catalog.

Rows were aligned by table spread and group bore; printed decimal-comma notation was converted to decimal-point notation. Metric tapered rollers use total mounting width T, not ring width or chamfer dimension. Ratings are directly in kN. Tapered and cylindrical bore spherical variants retain the listed designations and the corresponding mass column. Seven implausible mass readings were withheld. Conflicting repeated codes, source designation anomalies and unresolved dimensional conflicts were excluded; no competing brand's ratings were substituted.

Section 6.2.1 describes nominal oil speeds as thermal reference speeds under defined conditions. The 2,761 confirmed oil thermal reference values occupy the reference field; corresponding grease thermal values appear in record notes. All ZKL records lack independently confirmed speed limits and are excluded from default speed screening. Closure-specific speeds are withheld pending interpretation. Split bearings require manufacturer-specific mounting and operating checks. The extracted factual values do not establish current availability or redistribution rights.

## NKE

The [NKE General Catalogue 2018/10](https://www.fersa.com/wp-content/uploads/2025/06/NKE_Hauptkatalog_General_Catalogue_ENDE_compressed.pdf) comprises 1,040 PDF pages; SHA-256 `67ea8174ddd6d3c10e165e1472afaac3a138469e6ae544e6dbf4148ed6ff2d9b`. The two normalized files contain 1,487 ball-bearing and 1,721 roller-bearing or paired-design records from 149 selected primary product-table pages. Each record links to the source PDF page and identifies the printed page. The source publication contains a reproduction notice; see the repository's data-rights statement. No permission to redistribute catalog material is implied.

Rows were parsed from the dimensional, rating and speed columns with explicit bore-group tracking. Paired continuation pages supplied masses only when row counts and bore sequences matched, with designation matching where printed. Metric tapered rollers use overall width T; inch-size records use checked metric equivalents. Face-to-face matched tapered roller pairs use total width 2T and the pair's ratings, not those of one bearing. The ISO alternative designation is recorded in the note when present rather than counted as a second product. Retaining-ring designs require a separate check of the actual mounting envelope.

The NKE technical section (printed page 277, PDF page 282) specifies a 25% reduction of the tabulated kinematic limit for open grease-lubricated bearings. For open bearings, the tabulated limit is retained and its 75% grease value is stored separately. Closure-specific tabulated speeds for 642 sealed or shielded records are stored as grease ratings only; they are not used as oil limits. The 40 sealed double-row full-complement cylindrical designs have a stated speed rating without a confirmed limit basis; that value is retained in the note, not used for automatic screening. A thermal reference speed is not a limiting speed. Shielded bearings with a rotating outer ring require a further application-specific restriction (printed page 374).

Nine source observations were excluded: five inch/metric inconsistencies (including rows with an inherited conflicting bore), one ambiguous designation, two inconsistent standard-series widths and one implausible dynamic/static rating ratio. Fifteen source masses were withheld after an envelope check, and seven continuation-page masses could not be matched reliably. The normalized subset contains 3,168 records with grease speed limits, 2,526 with tabulated kinematic limits, and 2,856 with masses. Product availability, technical suitability and catalog data rights remain subject to independent review. Other catalog sections including thrust bearings, sleeves, housing units and extended-inner-ring designs are not included in this batch.

## Source-link examples
The separate source-linked dataset is recorded in `data/seed.csv` with row-specific public OEM sources, accessed 28 December 2026. Data status: Source-linked. Unknown values remain blank. Two NACHI entries omit speed limits because the lubricant-specific column interpretation has not been confirmed. All listed Timken C1 ratings are for one million revolutions.

Four SKF overlaps (6205, 6305, 22212 E and W 6305) agree on the primary dimensions and C/C0 ratings. The 2018 catalog baseline takes precedence without modification. The alternative values and manufacturer product-page URLs remain available in the seed dataset and application bearing-details panel; the duplicate source observations do not inflate the searchable designation count or create duplicate screening candidates. Mass and family-label differences are not forcibly reconciled across editions.

## KRW

The historical source is *KRW Bearings Delivery Programme*, edition 2006. Each row in `data/krw.csv` includes the printed page and the corresponding PDF page. The source PDF has SHA-256 `19e9c412e14b8a31b23cbdce4d18ee3844c0433ae4e3625210dacabce7a7f185`. [Source PDF](https://bearingnet.eu/catalogs/catalog-krw.pdf)

| Family | Printed pages | Records |
|---|---:|---:|
| Deep groove ball | 148–153 | 185 |
| Angular contact ball | 158–162 | 165 |
| Four-point contact ball | 166–168 | 104 |
| Cylindrical roller | 180–194 | 550 |
| Full complement cylindrical roller | 202–206 | 147 |
| Barrel roller | 241–242 | 60 |
| Spherical roller | 247–253 | 226 |

The product tables present static rating C0 first and dynamic rating C second. Both ratings and the fatigue load limit Cu are in kN. Design limiting speed ng is available for all 1,437 designations. Thermal reference speed is available for 868. The tables give no lubricant-specific limit for these entries. Check the lubricant and permissible operating temperature separately. Two designations, 71836MP and NU2048E.M2A, were excluded pending confirmation of the published mass against their boundary dimensions.

### Additional cylindrical roller bearings

The file `data/krw_cylindrical.csv` contains 443 additional designations from the same 2006 edition.

| Product table | Printed pages | Records | Speed data |
|---|---:|---:|---|
| Inch-series cylindrical | 195–196 | 65 | Separate grease and oil limits |
| Double row, NN30 and NNU49 series | 197–200 | 60 | Design limit |
| Double row full complement | 207–213 | 246 | Design limit and thermal reference |
| Multiple row full complement | 214–216 | 72 | Design limit and thermal reference |

Dimensions are the metric values printed in the tables. Each inch-series bore was also compared with its inch value. XLRJ4¼.MPB was excluded because 4¼ inches equals 107.95 mm and the same row gives 114.300 mm. The two entries for MRJA51/2E.M2 on printed page 195 have identical values and differ only in designation spacing. They count once. Unreported speeds and fatigue load limits remain empty.

## LYC

See the [LYC coverage audit](LYC_COVERAGE.md) for counts and remaining gaps by printed spread.

The file `data/lyc_ball.csv` contains 596 deep groove ball bearing designations from the 2016 *LYC Bearings General Catalogue*. Printed pages 101–120 contributed 287 records, the snap-ring-groove tables on pages 121–126 contributed 74, the shielded tables on pages 127–132 contributed 103 and the sealed tables on pages 133–140 contributed 132. A PDF page contains two printed pages. The CSV page field gives the left page and the record note gives the full spread. [Manufacturer catalogue](https://bearingfactory.es/products/LYC-Catalogue.pdf)

Identities use the present designation column. Spaces within designations were removed. Metric dimensions, basic dynamic and static ratings in kN, lubricant-specific speeds in rpm and available mass in kg were matched to the same table row. Bore values were carried within the printed group and checked using two text layouts. Oil speed is omitted for double-closure designations. No generic limiting speed was inferred. Conflicting designations and ambiguous rows were excluded. The source PDF has SHA-256 `df075ae54b83dff5236dad1f9703052381c9b23b6f410f801a6232eb4e665b99`. The 2016 catalogue identifies LYC as its copyright holder and requires permission for reproduction of the catalogue.

### Self-aligning ball and spherical roller bearings

The file `data/lyc_self_aligning.csv` contains 16 self-aligning ball bearing designations from printed pages 147–148 and 538 spherical roller bearing designations from printed pages 215–234. Of the 554 entries, 291 have cylindrical bores and 263 have tapered bores. Only designations explicitly identified in the corresponding present-designation column are included. Where both bore designs share a row, their ratings, dimensions, lubricant-specific speeds and mass are the values published for that row.

The 2016 table on printed pages 145–146 repeats the minimum corner radius in the dynamic load rating column. The file `data/lyc_self_aligning_archived.csv` contains 62 corresponding designations from the [archived LYC General Catalogue](https://pioneerbearings.com/LYC%20General%20Catalog.pdf#page=106), with 28 on printed page D-3, 30 on D-4 and four on D-5. Each of the 31 rows supplies a cylindrical-bore designation and its tapered-bore variant. Their present designations and boundary dimensions agree with the 2016 table. The bore also agrees with the designation's size code.

The archive supplies every imported numerical field, including both speed limits. Some static ratings, speeds and masses differ between editions. Each record identifies its exact printed page. The PDF link opens the first product table. The file `data/lyc_self_aligning_online.csv` contains the exact 1206TN1 entry from the [LYC online self-aligning catalogue](https://www.lycbearing.com/products/self-aligning-ball-bearings/), verified on 30 December 2026. A designation search for 1206 shows separate rows for 1206, 1206K and 1206TN1. The 1206TN1 row supplies the 30 × 62 × 16 mm boundary dimensions, 15.6 kN dynamic and 5.85 kN static ratings, and 9,000 rpm grease and 11,701 rpm oil limits. The online table omits mass. The [2016 chapter excerpt](https://res.lycbearing.com/upload/lyc-products-catalogue/20160913/2016IMOXBBKoyH.pdf#page=3) independently identifies the suffix and boundary dimensions and repeats the corner radius in the dynamic rating column.

### Additional spherical roller bearing variants and split assemblies

The file `data/lyc_spherical.csv` adds 40 present designations from printed pages 215–234, including 37 cylindrical-bore variants and three tapered-bore variants. Bore type follows the designation column. The dimensions, ratings, grease and oil limits and mass come from the same table row.

Printed pages 235–236 supply 17 split assemblies. B is the total mounting width in mm. The dimension marked C is the outer-ring width in the drawing. The catalog field C stores the dynamic load rating in kN. The split table gives no limiting speeds, so the grease and oil fields are empty.

### Angular contact ball bearings

The file `data/lyc_angular.csv` contains 191 single-bearing designations from printed pages 263–278 and 450 matched pairs from printed pages 279–292 of the 2016 LYC catalogue. Each pair designation appears in the present-designation column for its arrangement. DT denotes tandem, DB back-to-back and DF face-to-face. Each arrangement contributes 150 records.

Pair ratings and mass come directly from the assembly table. The published overall width 2B was checked against the single bearing of the same designation stem and boundary diameters. The manufacturer's angular contact guidance on printed pages 261–262 gives 80% of the single-bearing limit for a pair. Each lubricant-specific pair speed was retained only when the assembly table value met that limit. This check left nine grease limits and three oil limits empty. No replacement speeds were estimated.

### Large-bore angular contact ball bearings

The file `data/lyc_large_bore_angular.csv` adds three single bearings from [printed pages 277–278](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=142) where the published ring width B equals the maximum overall width T. The two other single-bearing rows, SN 70/1060MA YA and 70/1250 BMB, lack a published maximum T and remain pending confirmation of the mounting envelope.

The [matched-pair table on pages 291–292](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=149) supplies two tandem pairs and one face-to-face pair. Each row uses the complete width 2B and the ratings of the assembly. LY-7027 is listed in the tandem column with no suffix. Its printed designation is retained. The published pair speeds are recorded in the notes. Their normalized grease and oil fields remain blank until the exact single-bearing variants can be checked against the catalogue's paired speed guidance.

### Single-row tapered roller bearings

The file `data/lyc_tapered.csv` contains 267 metric designations from printed pages 303–320 and 75 inch-series assemblies from pages 321–328 of the 2016 LYC catalogue. Assembly width T in mm supplies the normalized width field. The metric equivalents in the inch-series tables are recorded to the precision printed. Each inch-series identity retains the combined cone and cup designation. C and C0 come from the basic load rating columns in kN. The product table also uses the symbol C for outer-ring width in the dimensions section.

The source provides both grease and oil limits for 327 assemblies. Both fields are empty for the remaining 15. Rows with incomplete assembly dimensions or repeated designations were excluded. Designation 30328 was omitted because its printed bore of 150 mm disagrees with bore code 28.

### Multi-row tapered roller assemblies

The file `data/lyc_multirow_tapered.csv` contains 45 double-row assemblies from printed pages 343–352 and 142 four-row assemblies from pages 353–366 of the 2016 LYC catalogue. These tables identify overall width T. Each retained identity comes from the present-designation column. Compound cone and cup designations identify a single assembly.

The width field contains T in mm. For example, 31326/DF has overall width T = 144 mm and ring width B = 132 mm. Both basic ratings apply to the assembly. None of these tables report speed limits, so the 187 records have empty speed fields.

The file `data/lyc_metric_double_row_tapered.csv` adds 123 metric assemblies from [printed pages 329–338](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=168). The drawings identify B as the overall width and C as the outer ring width. The normalized B field uses the former. Separate rating columns supply the dynamic and static values. The notes retain the outer ring width and the speed fields remain empty. 

The file `data/lyc_inch_double_row_tapered.csv` adds 26 assemblies from the [inch-series tables on pages 339–342](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=173). Bore, outside diameter and overall width B retain the published millimetre precision. The note records the outer ring width C where the table supplies it. The basic rating columns give C and C0 in kN. Speed limits remain blank.

The assembly EE420800D/421450 already has a rated entry on page 343. Its repeat on page 339 omits both ratings and was consolidated with that existing record. Two rows lack overall width B. Six rows give only a legacy designation and one further assembly code needs confirmation. The printed component strings EE72215/722186CD and HM259049/HM25910CD also remain pending. The [supplemental product-sheet links](CATALOG_REFERENCES.md#additional-reading-and-transcription-checks) document comparable Timken component references used to check the designation and bore conventions. All imported data come from the LYC tables.

### Single-row cylindrical roller bearings

The file `data/lyc_cylindrical.csv` contains 432 designations from printed pages 155–182 of the 2016 LYC catalogue. The selected tables contributed 82 N, 17 NF, 130 NJ and 203 NU designs. Their bores range from 17 to 1,600 mm. Spaces within designations were removed. The bore was checked against both its printed group and the bore encoded in the designation. Repeated designations and rows that could not be reconciled were excluded.

Each record gives width B in mm, basic dynamic and static ratings in kN, grease and oil limiting speeds in rpm and mass in kg. Each URL identifies the PDF spread for the product row.

### Flanged and double-row cylindrical roller bearings

The file `data/lyc_flanged_double_row.csv` contains 45 NUP designations from printed pages 183–188 and 102 double-row designations from printed pages 189–198 of the 2016 LYC catalogue. The double-row tables contributed 72 NN and 30 NNU designations. Selection was limited to these three series with a verified bore, outside diameter, width, basic dynamic and static ratings, both lubricant-specific limiting speeds and mass. Each bore was checked against its printed dimension group and the bore encoded in the designation. Spaces within designations were removed.

### NNF double-row cylindrical roller bearings

The file `data/lyc_nnf.csv` adds eight NNF assemblies from [printed pages 199–200](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=103). The drawing distinguishes the two ring widths B and C. Several rows give C as 1 mm larger than B. The normalized B field uses the larger of the two published widths as the axial envelope of the illustrated centered assembly. The record note preserves the original column labels and values. Confirm the individual ring and shoulder clearances against the exact product drawing.

The NKE catalogue and the SKF NNF 5011 product drawing provide a check on the width convention for analogous products. The inserted dimensions and ratings come from the LYC table. The retained rows have an explicit grease limit and leave the oil limit blank. Six rows omit one ring width and remain pending confirmation of the assembly envelope.

### Four-row cylindrical roller bearings

The file `data/lyc_four_row_cylindrical.csv` contains 66 assemblies from printed pages 201–208 of the 2016 LYC catalogue. Each record uses the bore d, outside diameter D and boundary width B. Both basic ratings are in kN and mass is in kg. These tables omit speed limits.

Only rows whose full present designation and numeric dimension code agreed with the tabulated dimensions were included. The selected dimension codes concatenate d/5, D/5 and B with dimensions in mm. FCDP96130500 was excluded because the tabulated B of 450 mm conflicts with the 500 mm width indicated by the designation. Duplicate and unresolved entries were excluded.

### Needle roller bearings with inner rings

The file `data/lyc_needle.csv` contains 27 single-row NA bearings from printed pages 241–244 and six double-row NA bearings from printed pages 247–248 of the 2016 LYC catalogue. Only assemblies with a published inner-ring bore d were included. The separate raceway diameters F and Fw were excluded from the bore field. Each row gives the outside diameter D, boundary width B, dynamic and static load ratings, grease and oil limiting speeds and mass. The note identifies single-row or double-row construction.

### Long cylindrical roller bearings

The file `data/lyc_long_cylindrical.csv` contains four assemblies from [printed pages 253–254](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=130). The drawing identifies B as the outer ring width and b as the inner ring width. The normalized B field stores the larger width for mounting-envelope screening. For NAOL6/282WBJR, the published outer ring width is 87 mm and the inner ring width is 118 mm. Its normalized width is 118 mm. The note preserves both dimensions for checking ring-specific mounting clearances.

Ten rows with present designations lack the inner ring width. A further row lists only the original designation 254941HKU. These eleven rows remain pending. The [archived LYC General Catalogue, p. G-9](https://pioneerbearings.com/LYC%20General%20Catalog.pdf#page=194) was checked for the corresponding drawings and shared designations. Its shared rows also leave the inner ring width blank where the 2016 table does. The retained values come from the 2016 LYC table.

### Four-point contact ball bearings

The file `data/lyc_four_point.csv` contains 26 QJ, QJF and QJS designations from printed pages 293–296 of the 2016 LYC catalogue. Only rows with equal published B and T widths, a bore matching the designation, both basic ratings, both speed limits and mass were included. The speed fields follow the original column labels. QJ234N2 has a grease limit of 2,000 rpm and an oil limit of 1,500 rpm in this edition.

### Single-direction thrust ball bearings

The file `data/lyc_thrust_ball.csv` contains 158 flat-back single-direction thrust ball bearing designations from printed pages 371–382. The bore is the shaft washer diameter d. The outside diameter is the housing washer diameter D. The normalized B field stores the overall height H. The source lists dynamic and static axial ratings in kN, grease and oil limits in rpm and mass in kg. Asterisks preceding designations are recorded in the note.

Three identical repeat entries for bore 170 mm were consolidated using their first appearance on printed pages 375–376. Rows with legacy-only or nonstandard designations were excluded where the bore could not be independently checked. The catalogue prints an overall height of 5 mm for 51230, which is inconsistent with its 5.8 kg mass and boundary diameters. It prints a 1,180 mm bore for 510/1080. Both rows were omitted pending clarification.

### Double-direction and angular contact thrust ball bearings

The file `data/lyc_thrust_ball_variants.csv` contains six flat-back double-direction bearings from printed pages 383–384 and 32 angular contact thrust ball bearings from printed pages 385–388.

The double-direction assembly drawing identifies the center shaft washer bore as d1 and the housing washer bore as d2. The normalized d field uses d1, even when the designation includes the d2 value. The normalized B field uses the overall height H. The source dimension B is the shaft washer thickness and appears in the record note with the housing washer bore. The listing for 9038980 lacks the basic load ratings required for inclusion.

The angular contact drawings identify the shaft washer bore as d, the housing washer outside diameter as D and the overall height as H. Contact angles, housing washer bores and shaft washer outside diameters appear in the notes. All 38 retained records have both ratings, both speed limits and mass. Current designations come from the present-designation column, including the 1688/620 entry.

### Cylindrical roller thrust bearings

The file `data/lyc_thrust_cylindrical.csv` contains 65 designations from printed pages 393–398. The product table drawings identify d as the shaft washer bore, D as the housing washer outside diameter and H as the overall height. The normalized B field stores H. Only present designations with verified assembly dimensions and basic ratings were included. Special designations without a verifiable bore and legacy-only rows were excluded. The bore encoded by each retained designation agrees with the printed bore.

Both grease and oil limits are blank for 89324 and 817/610M/P4YB5 because the source omits them. The 872/1320 table gives a mass of 105 kg. The normalized mass is blank pending confirmation of the low value relative to its dimensions and nearby series entries. The entry for 81184 was excluded because the printed shaft washer outside diameter D1 exceeds the stated assembly outside diameter D. The 81724 row gives a 100 mm housing washer bore d1 for a 120 mm shaft washer bore d and was also excluded.

### Tapered roller thrust bearings

The file `data/lyc_thrust_tapered.csv` contains 12 designations from printed pages 399–400. The normalized B field uses the overall assembly height H. Both grease and oil speed limits are available for every included designation. The 91742 and 91742 DS variants retain their respective heights of 122 mm and 150 mm.

T135 was excluded because its printed bore of 84.925 mm exceeds its 76.2 mm outside diameter. The table gives a mass of 798 kg for 99464M, which exceeds the mass of a solid steel ring of the stated dimensions. The mass field is blank pending confirmation.

### Spherical roller thrust bearings

The file `data/lyc_thrust_spherical.csv` contains 90 present designations from printed pages 401–408. Bore d and outside diameter D follow the assembly drawing. The normalized B field uses the overall height H. The table also uses the symbols B and C for individual washer thicknesses. The normalized C field uses the dynamic load rating in kN. All retained rows supply separate grease and oil limits.

The supplementary designations LY-Z089, LY-Z092 and LY-Z088 were deferred because their bores could not be verified against a designation reference. The 29428 row has a bore-code discrepancy and 29292 gives D1 greater than D. The dynamic ratings printed for 29238, 294/750 and 294/800 need confirmation against comparable series entries. Those rows were omitted. The printed mass of 3.88 kg for 9069480 needs confirmation, so its mass field is blank.

### Hub, redirection, pump and clutch bearings

The tables on printed pages 411–422 list designations and boundary dimensions. They omit the basic dynamic and static load ratings required by the current catalogue schema. These product groups remain pending matching manufacturer rating data.

### Yoke-type track rollers

The file `data/lyc_track_roller.csv` contains 14 NUTR and NUTR X designations from the yoke-type table on printed pages 425–426. Both variants in each row use the shared dimensions, load ratings, grease limit and mass that LYC publishes for that row. The normalized B field uses the overall bearing width. The outer ring width is recorded in the note. Oil limits are blank. Verify track contact and permissible track load separately.

### Stud-type track rollers

The file `data/lyc_stud_track_roller.csv` contains 10 NUKR and NUKR X designations from [printed pages 425–426](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=216). The diagram identifies d as the mounting stud diameter and B as the overall length. The record note gives the outer ring width. Each designation uses the ratings, grease limit and mass of its published row. Oil limits are blank. The NUKR40 and NUKR40X row lists a dynamic rating of 1834 kN alongside a static rating of 22.6 kN. Both variants were held pending confirmation.

### One-way bearings

The file `data/lyc_one_way.csv` contains 24 open and sealed DX62/DXN62 designations from [printed pages 427–428](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=217). The [manufacturer-hosted excerpt](https://res.lycbearing.com/upload/lyc-products-catalogue/20160913/2016IMQAjz7wsX.pdf#page=3) confirms the printed designations, dimensions and horizontal alignment of the four variants in each bore group.

The 2016 table labels its load columns kN. The [archived GMN Ball Bearing Clutches tables](https://www.precise-rotation.ru/_ld/0/30_GMN_____GMN.pdf#page=2) give the same dynamic and static figures explicitly in newtons for the FK and FKN sizes that LYC lists under corresponding designations. For sizes 6203–6208, the boundary dimensions, corner radius, speed and both loads match each size and seal variant. The DXN keyway dimensions also match. For DX6203, the printed 6555 and 3175 therefore become 6.555 and 3.175 kN. The GMN comparison establishes the unit interpretation. LYC supplies the designation, dimensions, load figures, torque and speed for each record. The torque in the note is the LYC value.

The generic limiting-speed field stores the published rpm. LYC gives no lubricant-specific limit or mass. The records support lookup, dimensional comparison and export. Clutch selection and lubrication require the manufacturer's method, so these records are excluded from the built-in engineering calculations. DXN6304 and DXN6304-2RS remain pending because their printed corresponding designation points to size 6204, which has different boundary dimensions. The insert tables on printed pages 429–432 give torque and omit the ratings required by the current schema.

### Spherical plain bearings

The file `data/lyc_spherical_plain.csv` contains 79 radial designations from [printed pages 433–438](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=220), 17 angular contact designations from [pages 439–440](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=223) and eight thrust designations from [pages 441–442](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=224). Overall mounting dimensions B, T and H from the respective drawings populate the normalized B field. The approximate tilt angle is in each record note. The tables give sliding-contact ratings directly in kN and omit limiting speeds.

Designations listed on the same row use the corresponding published values. The parenthetical ratings for GEFZ19C and GEFZ25C are stored separately. GEFZ19S was already present on page 434. The unqualified GEFZ25 listing repeats the GEFZ25S dimensions and ratings, so it was treated as a repeat rather than a separate designation. The mass of GACZ152S is blank pending confirmation of the published 17.37 kg.

The [rod-end tables on pages 443–446](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=225) use thread and housing dimensions specific to the assembly. Their cataloguing needs a separate representation of the mounting geometry.

### Thin-section bearings

The file `data/lyc_thin_section.csv` contains 48 TD and TF ball-bearing designations from [printed pages 447–450](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=227) and 10 TDQJ and TFQJ four-point contact designations from [pages 451–452](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=229). Metric bore values were checked against the printed inch values and the size pattern of the designations. Both basic ratings are in kN. The source gives grease limits for all retained designations and leaves oil limits blank for the five sealed designations.

TD61100A has conflicting metric and inch bores. TD68508A and TD68608A conflict with the bore-size pattern. The printed width of TDQJ1108A needs confirmation against the rest of the TDQJ1 series. These four entries were held. The TD74400M record retains its published mounting dimensions and ratings. Its printed corner radius is flagged for confirmation before checking shoulder clearance.

The FPXU and CRB entries and the other specialty listings on [pages 453–454](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=230) lack the pair of basic dynamic and static load ratings required by the current schema.

## Expansion and use
The bundled SKF catalog covers 13 selected families and is not an exhaustive manufacturer catalog. Coverage remains partial for all 15 brands. Additional bulk imports require their own rights review and extraction audit. Manufacturer names and products are identified for reference only; no endorsement is implied. Verify current data, correct bearing suffix and rating context for any actual machine engineering work.

## SKF extraction corrections (0.45.1)

- NJ 410 and NU 410: normalized bore corrected from 110 mm to 50 mm; the [SKF cylindrical roller table, printed p. 530](https://www.metalservices.nl/uploads/categories/9/documents/skf-cilinderlagers.pdf#page=29) confirms the 50 × 130 × 31 mm boundary dimensions. Other fields are unchanged.
- C 5915-2CS5V/GEM9: the published 3.9 kg mass is withheld from the normalized catalogue. A solid steel annulus of 75 × 105 × 40 mm has an approximate mass of 1.33 kg at 7,850 kg/m³. The [2018 SKF table, printed p. 858](https://bestbearings.az/uploads/products/pdf/SKF%20KATALOQ1723639620.pdf#page=860) retains the suspect value. No replacement mass is inferred.
- The original extraction and its SHA-256 remain unchanged.

## SKF spherical roller mass updates (0.45.3)

The 2018 extraction lists 0.26 kg for both 22205 E and 22205 EK (printed p. 792). The solid steel annular envelope for 25 × 52 × 18 mm is approximately 0.231 kg at 7,850 kg/m³; the historical values warrant review. Exact current SKF product listings give [22205 E](https://www.skf.com/productcatalogue?designation=22205+E) at 0.174 kg and [22205 EK](https://www.skf.com/uk/products/rolling-bearings/roller-bearings/spherical-roller-bearings/productid-22205%20EK) at 0.171 kg. Only the normalized mass fields use the current listings; the source edition, ratings, speeds, dimensions and original CSV remain unchanged. The record notes identify the edition-specific override.

## URB self-aligning ball bearings

`data/urb_self_aligning.csv` covers 183 exact designations on printed and PDF pages 122–126 of the [URB General Rolling Bearings catalogue v.15_2019](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=122). The figures were checked against the page images. Boundary dimensions are d, D and B in mm, basic radial ratings Cr and C0r in kN, and lubricant-specific speed limits in rpm. Blank oil limits remain unknown. The printed 0.62 kg mass of 1300 exceeds its approximate solid steel annular envelope (0.076 kg); the mass is withheld pending confirmation. The 2207 RSR suffix is retained as printed. No source ratings are inferred from adjacent variants.

## URB single-row angular contact ball bearings

`data/urb_angular.csv` contains 126 exact designations on printed and PDF pages 142–144 of the [URB General Rolling Bearings catalogue v.15_2019](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=142). Boundary dimensions d, D and B are in mm; radial ratings Cr and C0r in kN; separate grease and oil limits in rpm; mass in kg. Variant-specific published values are retained, including 7309 BTN and BEP and 7315BMAP6. Contact angles and arrangement factors are not inferred. Confirm the exact variant before selection.

## URB large single-row angular contact bearings and matched pairs

`data/urb_angular_pairs.csv` contains 13 singles from page 145 and 164 matched pairs from pages 146–150. The DT, DB and DF diagrams give B per bearing, so the normalized pair width is 2B. Radial ratings, mass and lubricant-specific speed limits are published assembly values. Confirm preload and arrangement before selection. Three- and four-bearing stacks are deferred. Five page-150 pairs (7228BDT, 7230BDB, 7230BMDB, 7330BMDF and 7330BMP5DT) have dynamic ratings below the corresponding published single-bearing value and are withheld pending confirmation.

## URB single-row cylindrical roller bearings

`data/urb_cylindrical.csv` contains 99 exact N, NU, NJ and NUP designations on pages 160, 162 and 164 of the URB v.15_2019 catalogue, with corresponding bearing masses on facing pages 161, 163 and 165. Dimensions are d, D and B in mm, basic radial ratings Cr and C0r in kN, and lubricant-specific speed limits in rpm. The bearing-mass column is distinct from the optional thrust-collar mass. Variant-specific values are retained, including NJ204 ETN and NU2206 ETN. HJ thrust collars are not separate bearing records. Axial load capability depends on the configuration and operating conditions.

## URB single-row cylindrical roller bearings: continuation

`data/urb_cylindrical_166_171.csv` contains 99 exact N, NU, NJ and NUP designations on pages 166, 168 and 170 of URB v.15_2019; bearing masses are taken from facing pages 167, 169 and 171. The published radial ratings in kN, dimensions in mm, and grease and oil limits in rpm are retained. Optional HJ collar masses are excluded. The 207 ETN and NJ2208 ETN variants retain their distinct published ratings. Confirm axial load capability for the actual arrangement.

## URB single-row cylindrical roller bearings: pages 172–177

`data/urb_cylindrical_172_177.csv` contains 99 exact N, NU, NJ and NUP designations from even pages 172–176 with bearing masses from facing pages 173–177. Optional HJ collar masses are excluded. The distinct NJ210 ETN, NU311 ETN, NJ212 ETN ratings and variant-specific speeds in the 2212 and 312 series are retained. Confirm axial load capability for the actual arrangement.

## URB single-row cylindrical roller bearings: pages 178–183

`data/urb_cylindrical_178_183.csv` contains 99 exact N, NU, NJ and NUP designations from even pages 178–182 with bearing masses from facing pages 179–183. Optional HJ collar masses are excluded. The printed 50 mm width of NJ2314 EM6 (other 2314 variants 51 mm) is retained with a confirmation note. NP1016 MB retains its printed 16.5 mm width and distinct radial ratings. Confirm axial load capability for the actual arrangement.

## URB cylindrical roller bearings, pages 184–189

`data/urb_cylindrical_184_189.csv` adds 99 designations from even pages 184–188 and facing-page masses from 185–189. Page images were checked using the [distributor-hosted copy of the same v.15_2019 edition](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=184). Optional HJ collars are excluded. NUP217 EM retains the printed 114 kN static rating, compared with 194 kN for NUP217 E; confirm the exact variant with the manufacturer.

## URB cylindrical roller bearings, pages 190–195

`data/urb_cylindrical_190_195.csv` adds 99 designations from even pages 190–194 and the facing bearing mass tables on pages 191–195. Page images were checked against the [distributor-hosted copy of v.15_2019](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=190). Optional HJ collar masses are excluded. The NUP424 M retains its published 673 kN dynamic and 770 kN static ratings, distinct from the 670/780 kN ratings of adjacent 424 M variants.

## URB cylindrical roller bearings, pages 196–201

`data/urb_cylindrical_196_201.csv` adds 99 designations from even pages 196–200 and the facing bearing mass tables on pages 197–201. Page images were checked against the [distributor-hosted copy of v.15_2019](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=196). Optional HJ collar masses are excluded. The N334 EM retains its published 800 kN dynamic and 1020 kN static ratings, distinct from the 928/1150 kN ratings of adjacent 334 EM variants.

## URB cylindrical roller bearings, pages 202–207

`data/urb_cylindrical_202_207.csv` adds 71 designations from even pages 202–206 and the facing bearing mass tables on pages 203–207. Page images were checked against the [distributor-hosted copy of v.15_2019](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=202). Optional HJ collar masses are excluded. NU2338 EM6 retains the printed static rating of 1635 kN (NJ/NUP2338 EM6: 2628 kN). NU10/600 M retains printed grease/oil limits of 580/480 rpm; both discrepancies require manufacturer confirmation. This completes the single-row cylindrical roller table section.

## URB single-row full complement cylindrical roller bearings, pages 208–213

`data/urb_full_complement_208_213.csv` adds 69 NC, NCF and NJ...VH designations from even pages 208–212 with speed and mass from facing pages 209–213. Page images checked against the [distributor-hosted copy of v.15_2019](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=208). Page 208 lists NCF3005 V and NJ2305 VH while page 209 lists NCF3005 VH and NJ2305 V; retain dimensions and ratings from page 208 and withhold speeds and masses for both until the manufacturer confirms exact variants. Preserve the printed NCF2911V spacing and distinct NC3008 V/NCF3008 V and NC2917 V/NCF2917 V ratings.

## URB single-row full complement cylindrical roller bearings, pages 214–219

`data/urb_full_complement_214_219.csv` adds 68 NC, NCF and NJ...VH designations from even pages 214–218 with speed and mass from facing pages 215–219. Page images checked against the [distributor-hosted copy of v.15_2019](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=214). NJ2336 VH is excluded pending manufacturer confirmation: page 218 gives D = 300 mm, while page 219 gives D1 = 314.6 mm, greater than the stated outside diameter. No corrected dimension is inferred. The distinct NC2932 V and NCF2932 V masses (4 and 4.05 kg) are retained as printed.

## URB single-row full complement cylindrical roller bearings, pages 220–225

`data/urb_full_complement_220_225.csv` adds 69 NC, NCF and NJ...VH designations from even pages 220–224 with speed and mass from facing pages 221–225. Page images checked against the [distributor-hosted copy of v.15_2019](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=220). NC2972 V and NCF2972 V span separate table spreads and retain their distinct bearing masses of 36.8 and 36.5 kg. NCF2884 V retains its published 945.6 kN dynamic and 2329 kN static ratings.

## URB full complement cylindrical roller bearings, pages 226–231

`data/urb_full_complement_226_231.csv` completes the single-row full complement tables with 10 NCF designations (480–750 mm bores) on page 226, and adds 40 double-row NNC, NNCF and NNCL designations (25–130 mm bores) on pages 228 and 230. Single-row speeds and masses are on page 227; double-row speeds are on the rating pages and masses on pages 229 and 231. Page images checked against the [distributor-hosted copy of v.15_2019](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=226). Preserve the distinct masses of NNC4912 V (0.48 kg), NNCF4912 V and NNCL4912 V (0.46 kg each). Confirm axial load capability for the exact arrangement.

## URB double-row full complement cylindrical roller bearings, pages 232–237

`data/urb_full_complement_232_237.csv` adds 60 NNC, NNCF and NNCL designations (140–240 mm bores). Radial ratings and lubricant-specific speeds are from pages 232, 234 and 236; bearing masses are from facing pages 233, 235 and 237. Page images checked against the [distributor-hosted copy of v.15_2019](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=232). Preserve the page-boundary variants in the 4834 and 4840 series and distinct masses of NNC4840 V (5.7 kg) and NNCF4840 V/NNCL4840 V (5.8 kg each). Confirm axial load capability for the exact arrangement.

## URB double-row full complement cylindrical roller bearings, pages 238–243

`data/urb_full_complement_238_243.csv` adds 60 NNC, NNCF and NNCL designations (260–420 mm bores). Radial ratings and lubricant-specific speeds are from pages 238, 240 and 242; masses are from facing pages 239, 241 and 243. Page images checked against the [distributor-hosted copy of v.15_2019](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=238). Variant-specific masses retained; NNCL4972 V is not listed on these pages and is not inferred.

## URB open and sealed double-row full complement cylindrical roller bearings, pages 244–249

`data/urb_full_complement_244_249.csv` adds 30 open NNC, NNCF and NNCL designations (420–530 mm bores) and 15 sealed NNF designations (25–120 mm bores). Page images checked against the [distributor-hosted copy of v.15_2019](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=244). Open bearings use published lubricant-specific speed limits and facing-page masses. Sealed bearings use overall width B and the published grease limit only; oil limits are not inferred. NNCF5092 V is withheld: printed 460 × 680 × 130 mm dimensions and 365 kg mass exceed the solid steel annular envelope. NNC48/530 V and NNCL48/530 V repeat 5285 kN as dynamic and static ratings, unlike NNCF48/530 V (2285/5285 kN). NNC49/530 V, NNCF49/530 V and NNCL49/530 V repeat 10100 kN as dynamic and static ratings; these five records are withheld pending exact manufacturer confirmation.

## URB sealed double-row, axle-box and nonstandard cylindrical roller bearings, pages 250–255

`data/urb_cylindrical_250_255.csv` adds 10 sealed NNF records (130–240 mm bores), 14 railway axle-box pairs (85–160 mm) and 67 nonstandard single-row bearings (20–130 mm). Page images checked against the [distributor-hosted copy of v.15_2019](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=250). Sealed records use overall width B and the published grease limit only; mass from facing page 251. The page-252 axle-box drawings specify B per bearing, so paired assembly width is 2B. Published ratings and masses are retained for the listed pair without scaling; confirm assembly rating basis and railway application requirements. Four axle-box rows (WJ+WJP118/240 TN, WJ+WJP119/240 TN, WJ+WJP128/240 TN, WJ+WJP129/240 TN) are withheld because designation bores conflict with the grouped dimensional column. Nonstandard 484416 has two outside diameters (140/147.8 mm); a single-D schema cannot represent both. MR-320-129 is withheld because its 10.53 kg published mass exceeds the nominal solid steel annular envelope (approximately 10.50 kg); rounding or material differences remain possible. NF310 and NP5220 MNA retain their printed grease/oil speed ordering with confirmation notes.

## URB nonstandard cylindrical roller bearings, pages 256–261

`data/urb_cylindrical_256_261.csv` adds 36 single-row, 25 single-row full complement and 17 multi-row bearings. Source images: [distributor-hosted copy of v.15_2019](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=256). Page 258 uses masses from facing page 259. Page 260 row counts follow the section drawings; overall width B is retained and distinct outer-ring width C is recorded in notes. NUN5320 W33F2 is withheld because the listed 4.74 kg mass exceeds the nominal solid steel annular envelope (4.23 kg) and E exceeds D. NF5306 NV appears on pages 253 and 258 with identical dimensions, ratings and mass but conflicting construction headings and grease/oil speeds (8000/9500 versus 1900/4200 rpm); the existing identity is retained with both numeric speed limits blank pending manufacturer confirmation. The ten combined cylindrical roller/thrust bearings on page 261 are withheld because their separate radial and axial rating bases and geometry require a reviewed representation.

## URB extended-inner-ring and split cylindrical roller bearings, pages 262–264

`data/urb_cylindrical_262_263.csv` contains 20 NUB and five split single-row cylindrical roller bearings. Overall width B is retained; outer ring width C and drawing figure are documented in notes. Split records retain the grease-only speed limits. 493829 VC4NAS1 is withheld because figure 3 specifies a spherical outside diameter; 482916 VHS0 is withheld because only roller complement diameter F is given, not a shaft bore d. Pages 265–267 contain no additional rating table.

## URB single-row tapered roller bearings, pages 290–293

`data/urb_tapered_290_293.csv` adds 80 standard metric designations (40 per rating page 290 and 292; speed limits and masses on facing pages 291 and 293). Overall mounting width T is stored in the schema width field; cone width B and cup width C are retained in notes. Basic dynamic and static radial ratings are in kN. Equivalent-load factors are not inferred or imported. The printed mass of 32006 XA (0.017 kg) is withheld because it is inconsistent with comparable bearing sizes; no replacement value is inferred. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=290).

## URB single-row tapered roller bearings, pages 294–297

`data/urb_tapered_294_297.csv` adds 80 standard metric designations (40 per rating page 294 and 296; speed limits and masses on facing pages 295 and 297). Overall mounting width T is stored in the schema width field; cone width B and cup width C are retained in notes. Basic dynamic and static radial ratings are in kN. Equivalent-load factors are not imported or inferred. The printed 32215 A mass (2.62 kg) exceeds the nominal solid steel annular envelope (2.31 kg) and is withheld. The 32321 A dynamic rating (405 kN) is retained as printed but flagged because it is lower than the preceding 32320 A (578 kN). Manufacturer confirmation is required before use. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=294).

## URB single-row tapered roller bearings, pages 298–301

`data/urb_tapered_298_299.csv` adds 40 standard metric designations from rating page 298 and facing speed/mass page 299. Overall mounting width T is stored in the schema width field; cone width B and cup width C are retained in notes. Basic radial ratings are in kN; equivalent-load factors are not imported or inferred. T32040 X and T32040 XP5 are distinct published variants retained separately. The flanged outer-ring variants on pages 300–301 are deferred because the schema has no separate flange diameter D1 or flange width C1; a nominal outside diameter alone is insufficient for housing-clearance screening. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=298).

## URB inch-series single-row tapered roller bearings, pages 302–305

`data/urb_tapered_302_305.csv` adds 72 cone/cup assemblies (36 from each of rating pages 302 and 304; ratings, speed limits and masses on facing pages 303 and 305). Printed millimetre dimensions and exact paired designations are retained. Overall mounting width T is stored in the schema width field; cone width B and cup width C are retained in notes. Basic radial ratings are in kN; equivalent-load factors are not imported or inferred. The 07097/07204 and 07097/07196 entries are withheld because the same cone designation has conflicting printed bores (25.000 and 25.400 mm). The 365/362 R and 28678/28622 R entries are deferred because flange geometry cannot be represented in the existing schema. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=302).

## URB inch-series single-row tapered roller bearings, pages 306–309

`data/urb_tapered_306_309.csv` adds 67 cone/cup assemblies (36 from page 306 and 31 from page 308; ratings, speed limits and masses on facing pages 307 and 309). Printed millimetre dimensions and overall mounting width T are retained; cone width B and cup width C are recorded in notes. Basic radial ratings are in kN; equivalent-load factors are not imported or inferred. Eight flanged variants are deferred: 72212/72487 R, 3982/3920 R, 594/592 R, 42381/42587 R, 780/772 R, 74525/74850 R, 74537/74850 R and 74550/74850 R. The 795/792 assembly is withheld because its facing-page rating row is blank. Printed masses for 567/563 (2.68 kg) and 663/653 (3.73 kg) exceed the nominal solid steel annular envelopes (2.43 and 3.69 kg); both mass fields are withheld pending manufacturer confirmation. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=306).

## URB inch-series single-row tapered roller bearings, pages 310–311

`data/urb_tapered_310_311.csv` adds seven cone/cup assemblies, 158.750–234.950 mm bore, with overall mounting width T and facing-page radial ratings, speed limits and masses. Two flanged variants (46780/46720 R and 8578/8520 R) are deferred because flange geometry cannot be represented in the existing schema.

## URB spherical roller bearings, pages 320–323

`data/urb_spherical_320_323.csv` adds 50 exact designations (25 on each rating page 320 and 322; lubricant-specific speeds and masses on facing pages 321 and 323). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are retained in notes for reference only and are not automatically applied. The Y1 values for 22308 CKW33 and 22308 CW33 differ from adjacent C variants; retain as printed with confirmation warnings. Masses for 22308 MAKC4F80W33, 22209 MB and 22209 MBW33 exceed the nominal solid steel annular envelope and are withheld. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=320).

## URB spherical roller bearings, pages 324–327

`data/urb_spherical_324_327.csv` adds 50 exact designations (25 on each rating page 324 and 326; lubricant-specific speeds and masses on facing pages 325 and 327). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. The 22310 CYW33 static rating (202 kN) differs from adjacent CY variants (220 kN); retained as printed with a manufacturer-confirmation warning. All masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=324).

## URB spherical roller bearings, pages 328–331

`data/urb_spherical_328_331.csv` adds 50 exact designations (25 on each rating page 328 and 330; lubricant-specific speeds and masses on facing pages 329 and 331). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. All masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=328).

## URB spherical roller bearings, pages 332–335

`data/urb_spherical_332_335.csv` adds 50 exact designations (25 on each rating page 332 and 334; lubricant-specific speeds and masses on facing pages 333 and 335). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. All masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=332).

## URB spherical roller bearings, pages 336–339

`data/urb_spherical_336_339.csv` adds 50 exact designations (25 on each rating page 336 and 338; lubricant-specific speeds and masses on facing pages 337 and 339). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. All masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=336).

## URB spherical roller bearings, pages 340–343

`data/urb_spherical_340_343.csv` adds 50 exact designations (25 on each rating page 340 and 342; lubricant-specific speeds and masses on facing pages 341 and 343). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. All masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=340).

## URB spherical roller bearings, pages 344–347

`data/urb_spherical_344_347.csv` adds 50 exact designations (25 on each rating page 344 and 346; lubricant-specific speeds and masses on facing pages 345 and 347). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. All masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=344).

## URB spherical roller bearings, pages 348–351

`data/urb_spherical_348_351.csv` adds 50 exact designations (25 on each rating page 348 and 350; lubricant-specific speeds and masses on facing pages 349 and 351). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. The 22322 C, CW33, CK and CKW33 published Y1, Y2 and Y0 differ from adjacent CY variants; retained as printed with confirmation warnings. All masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=348).

## URB spherical roller bearings, pages 352–355

`data/urb_spherical_352_355.csv` adds 50 exact designations (25 on each rating page 352 and 354; lubricant-specific speeds and masses on facing pages 353 and 355). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. The mass cells for 24026 C and 24026 CW33 are blank in the source and remain blank. All 48 published masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=352).

## URB spherical roller bearings, pages 356–359

`data/urb_spherical_356_359.csv` adds 50 exact designations (25 on each rating page 356 and 358; lubricant-specific speeds and masses on facing pages 357 and 359). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. The published Y2 factor for 22228 CKW33 differs from adjacent C variants (3.5 versus 3.9); retained as printed with a confirmation warning. All 50 published masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=356).

## URB spherical roller bearings, pages 360–363

`data/urb_spherical_360_363.csv` adds 50 exact designations (25 on each rating page 360 and 362; lubricant-specific speeds and masses on facing pages 361 and 363). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. The differing ratings and Y1 for 24130 MBW33 and Y1 for 23230 C are retained as printed with confirmation warnings. All 50 published masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=360).

## URB spherical roller bearings, pages 364–367

`data/urb_spherical_364_367.csv` adds 50 exact designations (25 on each rating page 364 and 366; lubricant-specific speeds and masses on facing pages 365 and 367). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. All 50 published masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=364).

## URB spherical roller bearings, pages 368–371

`data/urb_spherical_368_371.csv` adds 50 exact designations (25 on each rating page 368 and 370; lubricant-specific speeds and masses on facing pages 369 and 371). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. The published 22234 MBK grease/oil speed limits (1300/1100 rpm) are withheld pending manufacturer confirmation; the exact printed pair is recorded in notes. The printed 23134 C mass (27.3 kg) exceeds its nominal solid steel annular envelope (26.86 kg) and is withheld; its differing ratings are flagged. All other 49 masses pass the envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=368).

## URB spherical roller bearings, pages 372–375

`data/urb_spherical_372_375.csv` adds 50 exact designations (25 on each rating page 372 and 374; lubricant-specific speeds and masses on facing pages 373 and 375). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. The designations 22336C and 23038C retain the printed spacing. All 50 published masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=372).

## URB spherical roller bearings, pages 376–379

`data/urb_spherical_376_379.csv` adds 50 exact designations (25 on each rating page 376 and 378; lubricant-specific speeds and masses on facing pages 377 and 379). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. Five designations retain their printed unspaced suffixes. The published e factor for 24140 CK30W33 (.14 versus .4 for CW33) is retained with a confirmation warning. All 50 published masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=376).

## URB spherical roller bearings, pages 380–383

`data/urb_spherical_380_383.csv` adds 50 exact designations (25 on each rating page 380 and 382; lubricant-specific speeds and masses on facing pages 381 and 383). Published radial ratings are in kN. Published load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. The published oil speed limit of 759 rpm for 24060 MBK30W33 is retained with a confirmation warning. All 50 published masses pass the nominal solid steel annular envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=380).

## URB spherical roller bearings, pages 384–391

`data/urb_spherical_384_391.csv` adds 99 of 100 printed designations (24 on rating page 384 and 25 each on pages 386, 388 and 390; speed limits and masses on facing pages). Published radial ratings are in kN. Load factors e, Y1, Y2 and Y0 are reference notes only and are not automatically applied. Printed designation 23698 CAW33 (340 mm bore, p. 385) is deferred because its identity conflicts with the table dimensions and adjacent 23968 CAKW33; no corrected designation is inferred. The 22264 CAKW33 and CAW33 grease/oil pairs (630/580 rpm) are withheld, as is the 23968 CAKW33 mass (47 kg exceeds nominal solid steel annular envelope of 43.28 kg). The 24060 MBW33 oil limit of 759 rpm is retained as printed and flagged. All other 98 masses pass the envelope screen. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=384).

## URB spherical roller bearings, pages 392–397, and thrust ball bearings, pages 450–453

`data/urb_spherical_392_397.csv` adds 73 designations (25 each on rating pages 392 and 394; 23 on 396). This completes the standard spherical roller tables; adapter-sleeve assemblies beginning on page 398 are outside the current scope. Load factors e, Y1, Y2 and Y0 are reference notes only. `data/urb_thrust_ball_450_453.csv` adds 38 flat-back single-direction thrust ball bearings (19 each on pages 450 and 452). Use shaft bore d and total assembly height H; basic ratings are axial in kN, not radial. Washer dimensions and facing-page mass are retained in source notes. Verify supported axial direction and minimum axial load before selection. All 111 published masses pass the nominal solid steel annular envelope screen. [Spherical roller tables](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=392); [thrust ball tables](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=450).

## URB thrust ball bearings, pages 454–465

`data/urb_thrust_ball_454_465.csv` adds 89 flat-back single-direction and 16 double-direction thrust ball bearings. Single-direction tables pp. 450–463 are now covered. Use shaft bore d and total assembly height H, not central washer thickness B; ratings are axial in kN. Four printed rows on p. 464 are deferred: both conflicting 52205 rows and 52207 and 52307 (ambiguous bore grouping). Nine single-direction masses and the printed 55 kg mass for 52208 exceed the nominal solid steel annular envelope and are withheld; printed values remain in notes. The nonmonotonic ratings for 51317 relative to 51417 M are flagged without adjustment. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=454).

## URB thrust bearings, pages 466–469 and 490–495

`data/urb_thrust_466_495.csv` adds 31 flat-back double-direction thrust ball bearings and all 62 standard 811/812 cylindrical roller thrust assemblies in the tabulated range. Seven rows with ambiguous grouped shaft bores (52413, 52214, 52314, 52414, 52417, 52418 and 52420) are deferred pending exact manufacturer confirmation. Use shaft bore d, overall height H and axial ratings. Facing-page washer and component dimensions are retained in notes; no separate washers or cage-only assemblies are imported. All 93 masses pass the nominal steel annular envelope screen. Sphered housing washer and nonstandard thrust configurations are deferred. [Ball tables](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=466); [roller tables](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=490).

## URB standard double-row cylindrical roller bearings, pages 272–279

`data/urb_double_row_272_279.csv` adds all 102 printed NN30 and NNU49 designations (28 each on rating pages 272, 274 and 276; 18 on 278). Published radial ratings and lubricant-specific speeds are retained, with masses from facing pages. The lower published ratings for NN3048 and NNU4964 KMW33 relative to the preceding same-series sizes are flagged for confirmation, not adjusted. All 102 masses pass the nominal solid steel annular envelope screen. Nonstandard, multi-bearing sets and ringless configurations beginning on page 280 are deferred. This completes the selected URB catalogue scope, subject to documented exclusions and final audit. [Distributor-hosted catalogue](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=272).

## URB double-direction thrust ball audit, pages 447 and 464–469

`data/urb_thrust_audit_447_464_469.csv` resolves nine previously deferred designations by matching shaft bores against the series-specific mounting table on p. 447 and retaining the ratings, overall heights, speeds and masses from pp. 464–469. All nine masses pass the nominal steel annular envelope screen. The two conflicting 52205 rows remain excluded; the printed 52208 mass remains withheld. [Mounting table](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=447).
