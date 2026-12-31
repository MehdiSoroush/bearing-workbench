# Catalog schema and data governance

One bearing variant per row. Composite identity is (manufacturer, designation), case-insensitive, with designation whitespace normalized. Duplicates are skipped, not overwritten. Source-linked and Catalog-derived records stay separate from imported records. Four separate SKF product-page records are retained in the source dataset and shown as alternate sources in bearing details; only baseline catalog rows are used for screening.

Required columns:

| Column | Meaning | Unit |
|---|---|---|
| brand | Manufacturer (or default import brand) | text |
| code | Exact designation including suffixes | text |
| family | Bearing family. Life screening requires a reviewed family label; see the bundled catalogue family selector. | text |
| d | Bore diameter | mm |
| D | Outside diameter | mm |
| B | Total mounting width; for tapered bearings use T | mm |
| C | Basic dynamic load rating at 1 million revolutions | kN |
| C0 | Basic static load rating | kN |
| source | Catalog title, product page or document reference | text |

For the Stud-type track roller family, d is the mounting stud diameter and B is the overall length. These records are searchable by designation and family and available for CSV export. They are excluded from bore filtering, boundary-dimension comparison and automated rating calculations.

For spherical plain bearings, B stores the applicable overall width or height from the drawing and C and C0 retain the published sliding-contact ratings. Those ratings use the manufacturer’s spherical plain bearing method. Approximate tilt is recorded in the note.

For the One-way clutch family, C and C0 store the catalogue load ratings in kN and the note gives published torque. The generic limiting field stores the catalogue speed. Records are available for lookup, dimensional comparison and export. Clutch records are excluded from automated screening and transfer to the life and lubrication forms.

For these Schaeffler combined needle roller families without inner rings, d is the shaft raceway diameter Fw, D is the housing fit diameter and B is the overall width C. The numeric load fields are radial. Axial ratings and any tabulated axial section diameter appear in the note.

Optional: Pu (fatigue load limit, kN), reference, limiting, grease, oil (rpm), mass (kg), url (HTTP(S)), page, pdf_page, note, status. Do not treat blank as zero. Reference speed is not a limit. Grease and oil speed limits are kept separate; generic catalog limiting speed is used when the chosen lubricant-specific field is absent. A generic limit does not certify performance in that lubrication condition.

A matched angular contact ball pair is a single catalog entry. Its code retains the DB, DF or DT arrangement, B is the total mounting width and C and C0 apply to the pair. For separately numbered tapered roller components, the designation joins the inner and outer ring numbers with a slash. Preserve leading zeros when importing codes into spreadsheets.

For combined INA NKIA and NKIB assemblies, C, C0 and Pu refer to the radial component. The note records the axial component ratings, fatigue load limit and load direction. Mixed families remain available for dimensional comparison and CSV export.

For CSV without brand, select the manufacturer in the application. The legacy input is compatible with the legacy SKF catalog.csv (fields code,family,d,D,B,C,C0,Pu,reference,limiting,mass,page,source,pdf_page). The original SKF CSV is bundled unchanged; the builder maps it into the multi-brand schema and adds manufacturer source URLs using the retained PDF page indices.

Add new catalogue document links to [Catalogue references](CATALOG_REFERENCES.md) using the existing Markdown link format. The build uses this list in the app and checks that each Catalogue-derived source URL appears in it.

Each new source batch should be reviewed for units, bearing variants, rating basis, speed basis, extraction accuracy, catalog edition and redistribution rights. Source-linked seed rows were individually checked against the public product pages listed in the CSV on 28 December 2026. Blank fields were left blank instead of inferred.

CSV input requires the case-sensitive headers code, family, d, D, B, C, C0 and source, plus brand or a default manufacturer. Numeric fields accept decimal and scientific notation, not thousands separators, hexadecimal notation or unit suffixes. Optional source URLs must be valid HTTP(S) URLs without embedded credentials. Unrecognized family labels remain available for lookup and export but are excluded from automated life transfer and screening until reviewed.

The optional export-only `bw_escaped_fields` column lists semicolon-separated text fields prefixed with an apostrophe to reduce spreadsheet formula interpretation. Direct application reimport restores only explicitly marked fields; ordinary leading apostrophes remain literal. Spreadsheet editing can change values or remove escape metadata, so retain the original CSV for backup and do not treat escaping as a universal spreadsheet security guarantee.
