# Bearing Workbench

**Version 1.0.0**

**Mehdi Soroush** | Rotating equipment engineering

Bearing Workbench is a portable engineering application for multi-manufacturer rolling-bearing selection, catalog analysis, fatigue-rating calculations and condition-monitoring support. The application runs locally without a server or runtime dependencies beyond a web browser.

![CI](https://github.com/MehdiSoroush/bearing-workbench/actions/workflows/ci.yml/badge.svg)

## Getting started

Open `dist/BearingWorkbench.html` from the extracted release ZIP. The [user guide](USER_GUIDE.md) covers setup, a worked example and the catalog tools.

The top-right language selector offers English, Farsi, French, German, Spanish and Simplified Chinese. English is the default. Navigation, core controls, all 49 bundled bearing-family labels and the vector chart headings and axes are localized. Common source-note sentences are translated in place with original wording available on hover. Methods & references calculation explanations, scope, headings and standards descriptions are localized; official source titles, other source notes and some detailed warnings remain in English. Farsi uses right-to-left workspace text. The preference is retained locally when browser storage is available. Print / Save PDF uses fixed-width, wrapping tables and repeated headers, with landscape paper for wide comparison, screening and lubrication views. Mathematical notation remains left-to-right in every locale.

## Engineering workspace

The workspace groups catalogue tools, engineering calculations, condition and maintenance modules, and resources. The catalogue uses a compact results table and persistent desktop inspector; smaller screens stack the inspector beneath the results. Clear filters restores the complete catalogue, and the active record is highlighted.

## Engineering modules

| Module | Capabilities |
|---|---|
| Catalog | Search by designation, manufacturer, family and dimensions; inspect ratings, speed limits and source references |
| Dimensional comparison | Identify bearings with identical boundary dimensions across manufacturers |
| Rating life | Basic and factor-modified life, equivalent loads, required ratings, static safety and life sensitivity |
| Variable duty | Revolution-weighted equivalent load, mean speed and peak static load |
| Selection | Screen by mounting envelope, basic life, static safety and applicable speed limits |
| Diagnostics | Ideal rolling-element defect frequencies, harmonics and CSV export |
| Lubrication | Reference-viscosity and product viscosity screening; manual viscosity ratio and side-fed grease replenishment estimate |
| Data management | Validated local CSV import, deduplication, filtered CSV export and print/PDF |

## Catalog coverage

The bundled dataset contains **45,943 unique manufacturer and designation combinations** across 16 brands and 49 bearing family labels.

| Manufacturer | Records |
|---|---:|
| RKB | 4,829 |
| LYC | 3,884 |
| KRW | 1,880 |
| NKE | 3,208 |
| ZKL | 3,352 |
| JTEKT / Koyo | 4,135 |
| NACHI | 4,026 |
| SKF | 3,911 |
| NTN | 3,627 |
| FAG | 3,062 |
| NSK | 2,492 |
| Timken | 2,234 |
| IKO | 639 |
| INA | 854 |
| THK | 195 |
| URB | 3615 |

Catalogue expansion prioritizes common bearing families, useful alternatives and verifiable manufacturer data. New families and brands can be added through the documented CSV format. [Data schema](docs/DATA_SCHEMA.md)

Version 0.95.0 introduces a catalogue review layer. Twenty-two source observations are annotated; the URB 72830CMA mass and LYC 306/22 grease/oil speeds are withheld from engineering use pending manufacturer confirmation. The archival normalized catalogue remains unchanged. C&U coverage is deferred pending accessible manufacturer data. [Catalogue audit](docs/CATALOG_AUDIT.md)

Version 0.94.0 adds nine URB double-direction thrust ball bearings whose shaft bores are confirmed by the manufacturer mounting table on p. 447. Two conflicting 52205 rows remain excluded. [URB mounting table](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=447)

Version 0.93.0 adds 102 standard NN30/NNU49 double-row cylindrical roller bearings (30–420 mm bores), completing the selected URB catalogue scope. [URB catalogue, pp. 272–279](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=272)

Version 0.92.0 adds 31 double-direction thrust ball and 62 standard cylindrical roller thrust bearings. Seven ambiguous bore groupings deferred. [URB catalogue, pp. 466–469](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=466), [pp. 490–495](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=490)

Version 0.91.0 adds 89 single-direction and 16 double-direction thrust ball bearings (10–560 mm bores). Four conflicting rows deferred and ten masses withheld. [URB catalogue, pp. 454–465](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=454)

Version 0.90.0 adds 73 spherical roller bearings (460–750 mm bores) and 38 single-direction thrust ball bearings (10–55 mm bores). Standard spherical roller tables completed; published load factors remain reference-only. [URB catalogue, pp. 392–397](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=392), [pp. 450–453](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=450)

Version 0.89.0 adds 99 spherical roller bearings (300–460 mm bores). One conflicting designation is deferred, two speed-limit pairs and one mass withheld; load factors remain reference-only. [URB catalogue, pp. 384–391](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=384)

Version 0.88.0 adds 50 spherical roller bearings (240–300 mm bores). Published load factors remain reference-only; one unusual oil speed flagged. [URB catalogue, pp. 380–383](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=380)

Version 0.87.0 adds 50 spherical roller bearings (190–240 mm bores). Published load factors remain reference-only; one differing e factor flagged. [URB catalogue, pp. 376–379](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=376)

Version 0.86.0 adds 50 spherical roller bearings (180–190 mm bores). Published load factors remain reference-only. [URB catalogue, pp. 372–375](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=372)

Version 0.85.0 adds 50 spherical roller bearings (170–180 mm bores). One published speed-limit pair and one implausible mass are withheld; load factors remain reference-only. [URB catalogue, pp. 368–371](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=368)

Version 0.84.0 adds 50 spherical roller bearings (160–170 mm bores). Published load factors remain reference-only. [URB catalogue, pp. 364–367](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=364)

Version 0.83.0 adds 50 spherical roller bearings (140–160 mm bores). Published load factors remain reference-only; two variants flagged for confirmation. [URB catalogue, pp. 360–363](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=360)

Version 0.82.0 adds 50 spherical roller bearings (130–140 mm bores). Published load factors remain reference-only; one differing Y2 factor is flagged. [URB catalogue, pp. 356–359](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=356)

Version 0.81.0 adds 50 spherical roller bearings (120–130 mm bores). Two unpublished masses remain blank; published load factors remain reference-only. [URB catalogue, pp. 352–355](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=352)

Version 0.80.0 adds 50 spherical roller bearings (110–120 mm bores). Published load factors remain reference-only; four variants have confirmation warnings. [URB catalogue, pp. 348–351](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=348)

Version 0.79.0 adds 50 spherical roller bearings (100–110 mm bores). Published load factors remain reference-only. [URB catalogue, pp. 344–347](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=344)

Version 0.78.0 adds 50 spherical roller bearings (90–100 mm bores). Published load factors remain reference-only. [URB catalogue, pp. 340–343](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=340)

Version 0.77.0 adds 50 spherical roller bearings (80–90 mm bores). Published load factors remain reference-only. [URB catalogue, pp. 336–339](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=336)

Version 0.76.0 adds 50 spherical roller bearings (65–80 mm bores). Published load factors remain reference-only. [URB catalogue, pp. 332–335](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=332)

Version 0.75.0 adds 50 spherical roller bearings (55–65 mm bores). Published load factors remain reference-only. [URB catalogue, pp. 328–331](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=328)

Version 0.74.0 adds 50 spherical roller bearings (45–55 mm bores). Published load factors remain reference-only; one differing static rating is flagged. [URB catalogue, pp. 324–327](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=324)

Version 0.73.0 adds 50 spherical roller bearings (25–45 mm bores). Three implausible masses are withheld; published load factors are retained in notes for reference only. [URB catalogue, pp. 320–323](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=320)

Version 0.72.0 adds seven large-bore inch-series tapered roller assemblies from URB pp. 310–311 and an offline six-language interface selector.

Version 0.71.0 adds 67 inch-series single-row tapered roller cone/cup assemblies (53.975–139.700 mm bores). Eight flanged variants and one unrated assembly are deferred; two implausible masses are withheld. [URB catalogue, pp. 306–309](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=306)

Version 0.70.0 adds 72 inch-series single-row tapered roller cone/cup assemblies (11.112–50.8 mm bores). Two conflicting cone-bore entries and two flanged variants are deferred. [URB catalogue, pp. 302–305](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=302)

Version 0.69.0 adds 40 standard single-row tapered roller bearings (120–220 mm bores). Flanged outer-ring variants are deferred because their additional outside diameter is not represented in the current schema. [URB catalogue, pp. 298–301](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=298)

Version 0.68.0 adds 80 standard single-row tapered roller bearings (65–120 mm bores). Overall mounting width T is retained; one implausible mass is withheld and one nonmonotonic published rating is flagged. [URB catalogue, pp. 294–297](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=294)

Version 0.67.0 adds 80 standard single-row tapered roller bearings (15–60 mm bores); overall mounting width T is retained. One anomalous mass is withheld. [URB catalogue, pp. 290–293](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=290)

Version 0.66.0 adds 20 NUB and five split single-row cylindrical roller bearings. Two specialized geometries are excluded. [URB catalogue, pp. 262–264](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=262)

Version 0.65.0 adds 78 nonstandard URB cylindrical roller bearings: 36 single-row, 25 single-row full complement and 17 multi-row designations. Conflicting NF5306 NV speed limits are withheld. [URB catalogue, pp. 256–261](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=256)

Version 0.64.0 adds 10 sealed NNF bearings, 14 railway axle-box pairs and 67 nonstandard single-row cylindrical roller bearings. Six inconsistent or ambiguous records are withheld. [URB catalogue, pp. 250–255](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=250)

Version 0.63.0 adds 30 open and 15 sealed URB double-row full complement cylindrical roller bearings. Six inconsistent records are withheld. [URB catalogue, pp. 244–249](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=244)

Version 0.62.0 adds 60 double-row URB full complement cylindrical roller bearings. [URB catalogue, pp. 238–243](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=238)

Version 0.60.0 adds 10 large single-row and 40 double-row URB full complement cylindrical roller bearings. [URB catalogue, pp. 226–231](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=226)

Version 0.59.0 adds 69 URB single-row full complement cylindrical roller bearings with 200–480 mm bores. [URB catalogue, pp. 220–225](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=220)

Version 0.58.0 adds 68 URB single-row full complement cylindrical roller bearings with 90–190 mm bores. [URB catalogue, pp. 214–219](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=214)

Version 0.57.0 adds 69 URB single-row full complement cylindrical roller bearings with 20–85 mm bores. [URB catalogue, pp. 208–213](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=208)

Version 0.56.0 adds 71 URB single-row cylindrical roller bearings with 190–710 mm bores. [URB catalogue, pp. 202–207](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=202)

Version 0.55.0 adds 99 URB single-row cylindrical roller bearings with 130–190 mm bores. [URB catalogue, pp. 196–201](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=196)

Version 0.54.0 adds 99 URB single-row cylindrical roller bearings with 100–130 mm bores. [URB catalogue, pp. 190–195](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=190)

Version 0.53.0 adds 99 URB single-row cylindrical roller bearings with 80–100 mm bores. [URB catalogue, pp. 184–189](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=184)

Version 0.52.0 adds 99 URB single-row cylindrical roller bearings with 65–80 mm bores. [URB catalogue, pp. 178–183](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=178)

Version 0.51.0 adds 99 URB single-row cylindrical roller bearings with 50–65 mm bores. [URB catalogue, pp. 172–177](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=172)

Version 0.50.0 adds 99 URB single-row cylindrical roller bearings with 30–45 mm bores. [URB catalogue, pp. 166–171](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=166)

Version 0.49.0 adds 99 URB single-row cylindrical roller bearings with 15–30 mm bores. [URB catalogue, pp. 160–165](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=160)

Version 0.48.0 adds 13 URB single-row angular contact bearings and 164 matched pairs. [URB catalogue, pp. 145–150](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=145)

Version 0.47.0 adds 126 URB single-row angular contact ball bearings with 10–110 mm bores. [URB catalogue, pp. 142–144](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=142)

Version 0.46.0 adds 183 URB self-aligning ball bearings with 5–110 mm bores. [URB catalogue, pp. 122–126](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=122)

Version 0.45.3 updates two SKF spherical roller bearing masses using current exact-designation product listings; other fields retain their original edition.

Version 0.45.1 documents and corrects three SKF extraction fields without modifying the original source file.

Version 0.45.0 adds 85 URB 60, 62 and 63 series deep groove ball bearings with 15–50 mm bores. [URB General Rolling Bearings catalogue](https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=94)

Version 0.44.0 adds 47 INA NUTR, PWTR and NNTR full-complement yoke track rollers from [Schaeffler HR 1](https://mir-podshipnikov.info/upload/pdf/schaeffler/obsshij-katalog-ina-chast-2.pdf#page=365).

Version 0.43.0 adds 62 INA NX, NKX and NKXR combined needle roller bearings from [Schaeffler HR 1](https://mir-podshipnikov.info/upload/pdf/schaeffler/obsshij-katalog-ina-chast-2.pdf#page=182).

Version 0.42.0 adds 106 complete INA 811, 812, 893 and 894 axial cylindrical roller assemblies from [Schaeffler HR 1](https://handel.pro/content/catalog/acb0603d-3d4d-49a0-acd8-a4dd829d6936/EN/Axialcylindrica-1.pdf#page=7).

Version 0.41.0 adds 52 INA KR, KRE and KRV stud-type track rollers from [TPI 108, printed pages 12–15](https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/tpi/downloads_8/tpi108_gb_gb.pdf#page=14).

Version 0.40.0 adds 45 INA yoke-type track rollers from [TPI 108](https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/tpi/downloads_8/tpi108_gb_gb.pdf#page=11). The [LYC coverage audit](docs/LYC_COVERAGE.md) records the remaining manufacturer source gaps.

Version 0.39.0 adds the LYC 1206TN1 self-aligning ball bearing using the exact variant in the [manufacturer’s online catalogue](https://www.lycbearing.com/products/self-aligning-ball-bearings/).

Version 0.38.0 adds 24 LYC DX62 and DXN62 one-way clutch designations from [printed pages 427–428](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=217). The catalogue lists the load ratings in kN after checking the original figures against the [archived GMN FK/FKN tables](https://www.precise-rotation.ru/_ld/0/30_GMN_____GMN.pdf#page=2).

Version 0.37.0 adds 62 LYC self-aligning ball bearing designations with cylindrical or tapered bores. The [archived LYC General Catalogue](https://pioneerbearings.com/LYC%20General%20Catalog.pdf#page=106) supplies the ratings, dimensions, speeds and mass.

Version 0.36.0 adds six LYC large-bore angular contact designations. The app preserves the overall mounting width and ratings of each single bearing or matched pair.

Version 0.35.0 adds four LYC long cylindrical roller bearings with both ring widths, basic ratings and separate grease and oil limits.

Version 0.34.0 adds eight LYC NNF double-row full complement cylindrical roller bearings. The records retain both printed ring widths and the published grease speed limit.

Version 0.33.0 adds 26 LYC inch-series double-row tapered roller assemblies from printed pages 339–342. Catalogue entries preserve the printed component designations and overall widths in millimetres.

Version 0.32.0 adds 123 LYC metric double-row tapered roller assemblies and an audit of the LYC 2016 catalogue by printed spread.

Version 0.31.0 adds 58 LYC thin-section ball bearings, including 10 four-point contact designations. Each record links to the product table and keeps lubricant-specific speed limits.

Version 0.30.0 adds 104 LYC spherical plain bearings for catalogue lookup, dimensional comparison and export. The radial, angular contact and thrust records retain their published sliding-contact ratings and approximate tilt angles.

Version 0.29.0 adds 10 LYC stud-type track rollers for catalogue lookup and export. Their mounting dimensions use the stud diameter and overall length.

Version 0.28.0 adds 14 LYC yoke-type track rollers and a linked catalogue reference list shared by the repository and the app.

Version 0.27.0 adds 90 LYC spherical roller thrust bearings. The records use the shaft-washer bore, housing-washer outside diameter and overall assembly height H.

Version 0.26.0 adds 12 LYC tapered roller thrust bearings. The records use the shaft-washer bore and overall assembly height H.

Version 0.25.0 adds 65 LYC cylindrical roller thrust bearings. The records use the shaft-washer bore and the overall assembly height H. Speed limits are available for 63 designations.

Version 0.24.0 adds six LYC double-direction thrust ball bearings and 32 angular contact thrust ball bearings. The records use the overall assembly height H. Angular contact bearing records include the published contact angles.

Version 0.23.0 adds 158 LYC single-direction thrust ball bearings with flat back faces. These records use shaft-washer bore, housing-washer outside diameter and overall assembly height.

Version 0.22.0 adds 40 LYC spherical roller bearing variants and 17 split assemblies. Split assembly records include the overall mounting width and basic load ratings. Their speed limits are unknown.

Version 0.21.0 adds 26 LYC four-point contact ball bearings from the QJ, QJF and QJS series. Each entry includes its published grease and oil limiting speeds.

Version 0.20.0 adds 33 LYC needle roller bearings with inner rings. Each record includes its bore, overall width, load ratings and separate grease and oil limits.

Version 0.19.0 introduces four-row cylindrical roller bearings as a searchable family with 66 LYC assemblies. These records include dimensions, basic load ratings and mass.

Version 0.18.0 adds 45 LYC single-row NUP and 102 double-row NN and NNU cylindrical roller bearings. Each record links to its product table and includes separate grease and oil speed limits.

Version 0.17.0 adds 432 LYC single-row cylindrical roller bearings from the N, NF, NJ and NU series. Each entry includes separate grease and oil limiting speeds.

Version 0.16.0 adds 187 LYC multi-row tapered roller bearing assemblies. The source tables provide assembly dimensions, ratings and mass. These records have unknown speed limits.

Version 0.15.0 adds 342 LYC single-row tapered roller bearing assemblies. The dimensional search uses their overall mounting width T, including for inch-series designs listed in millimetres.

Version 0.14.0 adds 191 LYC single-row angular contact bearings and 450 matched pairs. The pair records use overall mounting width and assembly ratings.

Version 0.13.0 adds 16 LYC self-aligning ball and 538 LYC spherical roller bearing designations. Each record identifies its cylindrical or tapered bore.

Version 0.12.0 adds LYC deep groove ball bearings from the 2016 general catalogue. The 596 designations include snap-ring-groove, shielded and sealed variants. Each record links to the product table for its exact designation.

Version 0.11.0 adds 443 KRW cylindrical roller bearings, including 65 inch-series designations with separate grease and oil speed limits. The multiple-row full complement designs are searchable as a separate family.

Version 0.10.0 adds 1,437 KRW designations from seven radial bearing families in the 2006 delivery programme. Each record links to its product table. Check the current specification when using these historical ratings.

Version 0.9.0 adds 3,208 NKE radial bearing and matched tapered roller pair designations. NKE grease speed limits follow the manufacturer’s documented speed reduction or closure-specific rating; thermal reference speed is not an operating limit. Forty sealed full-complement designs lack a confirmed limit basis.

Version 0.8.0 adds 3,352 ZKL designations, including standard radial bearings, full-complement designs and split bearings. ZKL thermal reference speeds are not treated as verified limiting speeds. Confirm historical product ratings before use.

Version 0.7.0 adds 5,663 records. RKB contributes ball, cylindrical, tapered, spherical and toroidal roller bearings. The IKO data includes 389 needle roller bearings with inner rings. IKO and THK together contribute 445 crossed roller bearings.

Of these additions, 3,245 have a limiting speed or a lubricant-specific speed. Default speed screening excludes the remaining 2,418. For crossed roller bearings, calculate equivalent loads using the manufacturer's method for the applied radial force, axial force and moment before evaluating life or static safety.

The catalog also includes 1,215 matched angular contact pairs. Each pair has its own designation, overall mounting width and load ratings.

The dataset preserves the full SKF extraction from the 2018 catalog. Four overlapping SKF product records appear as alternate observations. NTN contributes 3,622 catalog designations and five product records. NSK contributes 2,488 catalog designations and four product records.

FAG and INA contribute 3,600 designations from Schaeffler HR 1 (2006) and four individual product records. Confirm historical ratings against the current manufacturer specification. The 30 combined NKIA and NKIB bearings support lookup and dimensional comparison. Their radial roller and axial ball components require separate life calculations.

Each bundled record carries source information. See [catalog provenance](docs/CATALOG_PROVENANCE.md) and [data schema](docs/DATA_SCHEMA.md) for edition control, attribution, units and import requirements.

## Build and run

Requirements: Python 3.10+ for artifact generation; a current Chrome, Edge or Firefox browser for execution. The portable application requires no internet connection, account or installation.

```bash
git clone https://github.com/MehdiSoroush/bearing-workbench.git
cd bearing-workbench
python build.py
```

Open `dist/BearingWorkbench.html` in a browser. On Windows, `Open Bearing Workbench.cmd` opens the generated application. The source-preserved normalized catalog is generated as `dist/catalog.csv`; `dist/catalog_reviewed.csv` matches the engineering view embedded in the application and includes audit notes and withheld fields. Use the reviewed CSV for engineering workflows.

An optional Windows executable embeds the application and opens it in the default browser. Build with Go 1.22 or later:

```powershell
python build.py
cd launcher
go build -trimpath -o ../dist/BearingWorkbench.exe .
```

## Verification

Node.js 22+ is recommended for the automated calculation and catalog tests.

```bash
node --test tests/engine.test.js
```

Browser smoke tests require Playwright and Chromium:

```bash
npm install --no-save playwright@1.62.1
npx playwright install chromium
node tests/browser.test.js
```

The CI workflow runs the automated tests and builds the Windows executable. Generated artifacts are excluded from source control. See [validation](docs/VALIDATION.md) for the verification scope.

## Technical documentation

- [Calculation methods and applicability](docs/METHODS.md)
- [Catalogue references and source links](docs/CATALOG_REFERENCES.md)
- [Catalog provenance](docs/CATALOG_PROVENANCE.md)
- [LYC catalogue coverage audit](docs/LYC_COVERAGE.md)
- [Catalog schema and data governance](docs/DATA_SCHEMA.md)
- [Validation](docs/VALIDATION.md)
- [Version history](CHANGELOG.md)

## Engineering limitations

Bearing Workbench is a preliminary engineering and comparative analysis tool, not certified selection software. Dimensional equivalence does not establish interchangeability. Selection requires independent verification of manufacturer-specific ratings, equivalent loads, speed limits, fits, clearance, tolerances, arrangement, lubrication, temperature and operating conditions.

Imported datasets are processed locally. Browser storage support varies; export important imported records for backup.

## Attribution and data rights

Bearing Workbench is an independently developed engineering application intended for educational purposes, academic research and engineering training. It is not affiliated with or endorsed by any bearing manufacturer.

Manufacturer names, product designations and technical catalog data are used for identification and engineering reference. Third-party catalog data remains subject to applicable intellectual property rights, database rights and manufacturer terms. Its inclusion in this repository does not grant permission to reproduce, redistribute, commercially exploit or incorporate that data into other products.

Users of the application or repository are responsible for obtaining any permissions or licenses required for their intended use, reproduction or redistribution of third-party manufacturer data, and for complying with applicable rights and terms. Rights to use the software do not extend to third-party catalog data. Educational intent does not replace any required authorization.

### Numbered outputs and vector diagnostics

Catalogue results are numbered continuously within the filtered list, including across pages. Print / Save PDF prints the active view (the displayed catalogue page, not every match) with bearing designations and row numbers. CSV exports remain canonical. Comparison and screening tables are numbered independently. The SVG plots preserve sharpness under zoom and printing. Frequency lanes distinguish coincident kinematic lines; marker height is a display convention, not measured amplitude.

### Lubricant viscosity screening

The optional preliminary screen compares temperature-dependent viscosity for 97 source-linked products (92 oils from Mobil, Shell, TotalEnergies, FUCHS, Castrol and Klüber, plus five SKF greases). Oil families are separated into circulating, turbine, HM/HLP hydraulic, HV/HVLP hydraulic, and OEM-specified EP gear/bearing oil; turbine mode also includes the four explicitly turbine-applicable Mobil DTE Named products. The shortlist identifies matched grades and manufacturers. A confirmed custom datasheet pair and manufacturer reference-viscosity override remain available. The default interpolation is 40–100 °C; explicit exploratory extrapolation to 20–120 °C is available for circulating, turbine and hydraulic oils only. Estimates outside the interpolation domain are labeled and never included in the ordinary match list. A viscosity-ratio match is not an approval or an interchangeable-product claim. See [lubricant methods and source register](docs/LUBRICANT_SCREENING.md).
