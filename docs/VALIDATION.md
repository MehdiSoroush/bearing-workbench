# Validation — v0.98.0

| Verification area | Scope |
|---|---|
| Automated calculation tests | Analytical examples, invalid input handling, equivalent loads, duty cycles, frequencies, lubrication and selection criteria |
| Catalog integrity | Original SHA-256, row counts, unique identities, schema, numerical-field preservation, source references and retained alternate source observations |
| Data operations | Import validation, duplicate handling, CSV escaping, round-trip consistency and missing speed limits |
| Browser smoke test | Offline initialization, search, dimensional comparison, rating life, duty cycles, screening, diagnostics, lubrication and CSV import |
| Windows build | Compilation of the embedded-HTML launcher |

The calculation and catalog suite contains 145 automated test groups. The original SKF CSV contains 3,911 unique identities. The normalized catalog contains 45,943 unique records and four additional alternate source observations. The build tests compare the normalized rows against the SKF numerical fields, each NTN, NSK, HR 1, BS004EN, B2100E-4, Timken, RKB, IKO, THK, ZKL, NKE and KRW catalog row in the repository, and all 25 non-SKF product records.

The Schaeffler tests cover source volumes, printed page ranges, dimensional examples, speed classifications, mass omissions and the exclusion of combined bearings from single-exponent life screening. Browser tests exercise the disabled life control, dimensional comparison and restoration of life transfer when an eligible record is selected.

The version 0.6.0 tests cover the source and page references in all four new files. They check speed eligibility by seal and lubricant, the ordering of Timken C1 and C0, and the overall width and ratings of each matched pair. Timken [09067/09195](https://cad.timken.com/item/tapered-roller-bearings-ts-tapered-single-/tapered-roller-bearings-ts-tapered-single-imperi-2/09067-09195) and [09078/09195](https://cad.timken.com/item/tapered-roller-bearings-ts-tapered-single-/tapered-roller-bearings-ts-tapered-single-imperi-2/09078-09195) share a bore and outside diameter. Their respective assembly widths are 18.034 and 19.845 mm. Both values are checked.

Browser tests search JTEKT / Koyo, NACHI and Timken and transfer the [Timken NU219EMA](https://cad.timken.com/item/timken--single-row-cylindrical-roller-bearings/cylindrical-roller-radial-bearings-single-row-is/nu219ema) dynamic rating of 248 kN and static rating of 271 kN into the roller life calculation.

Version 0.7.0 checks the five additional files for unique designations, source hosts, printed pages, mass bounds and available speed limits. Regression cases cover RKB alternative cylindrical designs, tapered assembly width, closure speeds, IKO needle bearing widths and lubricant-specific speeds, crossed roller construction and THK mass units. Browser tests open records from all three new brands and transfer THK RB 2508 ratings to the roller life calculation.

Version 0.8.0 verifies the exact SHA-256 of the previous normalized CSV prefix, uniqueness, source pages, physical mass bounds, source-specific example dimensions and rating transfer eligibility. All ZKL records have unconfirmed operating speed limits. Browser coverage includes the ZKL catalog.

Version 0.9.0 checks exact prefix preservation of all 33,044 older records, NKE source-page references, manufacturer-specific grease reduction, closure-specific speed eligibility, matched-pair total width, and inch-to-metric dimensions. Browser tests include an NKE catalog record.

Version 0.10.0 verifies preservation of all 36,252 preceding records, checks examples from all seven KRW families, and opens a KRW designation in the offline browser test. The import audit compared every populated static rating, dynamic rating, fatigue load limit, design speed and reference speed with the corresponding column of the source PDF.

Version 0.11.0 checks byte preservation of the 37,689 earlier rows, examples from each added table, and the distinction between lubricant-specific, design and thermal reference speeds. The import audit checked every populated dimension, rating, mass and speed against its column at the designation’s position on the PDF page.

Version 0.12.0 verifies preservation of all 38,132 preceding records and tests LYC product-table references, dimensions, ratings and speed screening for several closure types. The offline browser test opens an LYC bearing.

Version 0.13.0 verifies preservation of all 38,728 preceding records, cylindrical and tapered bore examples, and the exclusion of the suspect self-aligning ball rating table. The import cross-check reconciled ordered numerical columns between PDF coordinates and a separate layout extraction.

Version 0.14.0 checks exact preservation of the 39,282 preceding records, single and paired rating examples, all pair widths and applicable speed limits. The browser test opens an LYC matched pair.

Version 0.15.0 verifies preservation of all 39,923 preceding records, metric and inch-series mounting widths, load rating order and missing lubricant-specific limits. The browser test opens an inch-series cone and cup assembly.

Version 0.16.0 verifies preservation of all 40,265 preceding records, double-row and four-row assembly examples, width T, load rating order and the handling of unknown speeds. Browser coverage includes a four-row LYC assembly.

Version 0.17.0 verifies preservation of all 40,452 preceding records and tests LYC cylindrical roller examples from each imported series, including dimensions, rating order and lubricant-specific speeds. The browser test opens an LYC cylindrical roller bearing.

Version 0.18.0 verifies preservation of all 40,884 preceding records, family classification and examples from the NUP, NN and NNU tables. The browser test opens an LYC double-row bearing.

Version 0.19.0 checks preservation of the 41,031 preceding records, classification of four-row cylindrical roller bearings, source dimensions, rating order and the handling of unknown speeds. Browser coverage includes a four-row LYC cylindrical roller bearing.

Version 0.20.0 verifies preservation of all 41,097 preceding records and checks LYC needle roller bore selection, load ratings and lubricant-specific speeds. The browser test opens an LYC double-row needle roller bearing.

Version 0.21.0 verifies preservation of all 41,130 preceding records and tests four-point contact bearing dimensions, ratings and lubricant-specific speeds. The browser test opens an LYC four-point contact bearing.

Version 0.22.0 verifies preservation of all 41,156 preceding records, checks spherical roller bore variants and tests split assembly widths and unknown speed limits. The browser test opens a split assembly by its exact designation.

Version 0.23.0 verifies preservation of all 41,213 preceding records, checks shaft-washer bore and assembly height for single-direction thrust ball bearings, and tests lubricant-specific screening. The browser test opens an LYC thrust ball bearing and transfers its axial ratings to the life form.

Version 0.24.0 verifies preservation of all 41,371 preceding records and checks shaft-washer bore, overall height, contact angle and speed fields in the new thrust ball records. The browser test opens records from both new bearing families.

Version 0.25.0 verifies preservation of all 41,409 preceding records and checks cylindrical roller thrust bearing dimensions, fractional bores, basic ratings and blank optional data. The browser test opens an LYC cylindrical roller thrust bearing and transfers its ratings to the life form.

Version 0.26.0 verifies preservation of all 41,474 preceding records and checks tapered roller thrust assembly heights, ratings, speed limits and unknown mass. The browser test opens an LYC tapered roller thrust variant.

Version 0.27.0 verifies preservation of all 41,486 preceding records and checks spherical roller thrust assembly heights, the distinction between washer thickness and dynamic load rating, and lubricant-specific speeds. The browser test opens an LYC spherical roller thrust bearing.

Version 0.28.0 verifies preservation of all 41,576 preceding records, confirms NUTR variant dimensions and unknown oil speeds, and checks that every catalogue source is linked in the app. The browser test compares the rendered links with the repository bibliography.

Version 0.29.0 verifies preservation of all 41,590 preceding records, checks stud roller dimensions and verifies exclusion from bore-based screening. The browser test checks the stud labels and disabled calculation shortcuts.

Version 0.30.0 verifies preservation of all 41,600 preceding records, checks overall dimensions and variant-specific sliding-contact ratings, and verifies that the new records are excluded from rolling-bearing screening. The browser test checks lookup, comparison access and the applicability message.

Version 0.31.0 verifies preservation of all 41,704 preceding records and checks thin-section geometry, the four-point contact classification and separate lubricant speed limits. The browser test opens a sealed LYC thin-section four-point contact bearing.

Version 0.32.0 verifies preservation of all 41,762 preceding records and checks how the recovered metric double-row taper tables map width, ratings and unknown speed limits. The browser test opens a matched LYC double-row arrangement.

Version 0.33.0 verifies preservation of all 41,885 preceding records and checks inch-series bore precision, overall widths, distinct cone and cup assembly identities, and blank speed limits. The browser test opens an LYC inch-series assembly.

Version 0.34.0 verifies preservation of all 41,911 preceding records and tests NNF envelope width, grease-limit screening and blank oil speed. The browser test opens an NNF record and verifies the printed ring widths shown in its note.

Version 0.35.0 verifies preservation of all 41,919 preceding records and tests long cylindrical roller envelope width, rating variants and both lubricant speed limits. The browser test opens the 118 mm assembly and verifies the width sent to dimensional comparison.

Version 0.36.0 verifies preservation of all 41,923 preceding records. The tests check single and paired widths, arrangement-specific ratings and exclusion of unconfirmed speeds from default screening. The browser test opens the large-bore face-to-face pair and transfers its assembly ratings to the life form.

Automated checks and selected source comparisons cannot establish the accuracy of every transcribed cell. Confirm the full designation, rating basis and operating limits in the current manufacturer documentation before equipment selection.

GitHub Actions records automated browser and Windows build results. Compilation is not equivalent to physical Windows runtime verification. The launcher is unsigned.

Catalog integrity tests do not independently establish the correctness or currency of every published manufacturer value. Coverage varies by manufacturer and family. Engineering applicability remains subject to manufacturer-specific checks and independent review.

Version 0.37.0 verifies byte-for-byte preservation of all 41,929 preceding records. Regression checks cover the 62 archived LYC designations, their printed pages and bore variants, the archived load ratings and both lubricant speed limits. The browser test checks the stored catalogue link and transfers the 1203K ratings to the life form.

Version 0.38.0 verifies byte-for-byte preservation of all 41,991 preceding records. The suite checks the converted ratings, shared fields and specific seal suffixes of all 24 LYC DX62/DXN62 designations. The browser test verifies record lookup, the source link, dimensional comparison and exclusion from automated life and lubrication transfer.

Version 0.39.0 checks the exact 1206TN1 designation, including its dynamic and static ratings, lubricant speed limits and source link. All 42,015 earlier records were preserved byte for byte. The browser test transfers the two confirmed ratings to the life form.

Version 0.40.0 preserves all 42,016 preceding records byte for byte. Tests cover the INA yoke-roller widths, distinct sealed designations, mass conversion, ratings and grease-only speeds. The browser checks source lookup and transfer of track-roller ratings to the life form.

Version 0.41.0 preserves all 42,061 preceding records byte for byte. Tests check the INA stud dimensions, equivalent grease speed fields, radial ratings, eccentric-collar details and independent masses. The browser checks the linked source and the unavailable life, comparison and lubrication transfers.

Version 0.42.0 preserves all 42,113 preceding records byte for byte. Tests cover each INA axial cylindrical roller series, washer geometry, rating units, the reference speed, and the manufacturer’s lubricant-specific limits. The browser checks the source link and transfer of axial ratings to the life form.

Version 0.43.0 preserves all 42,219 preceding records byte for byte. Tests cover the INA combined assemblies’ geometry, radial and axial ratings, variant masses and lubricant-specific speeds. The browser checks the shaft raceway label, linked source and unavailable bore comparison, lubrication and life transfers.

Version 0.44.0 preserves all 42,281 preceding records byte for byte. Tests cover yoke assembly widths, seal variants, mass units, radial ratings, permissible loads and the continuous grease speed basis. The browser checks the PWTR source link and rating transfer. The user guide’s worked SKF example was checked against the bundled row and calculation engine.

Version 0.45.0 retains all 42,328 preceding records byte for byte. Tests cover the URB bore groups, exact suffixes, assembly dimensions, manufacturer-specific ratings, and lubricant limits. The browser checks the URB filter, source link and rating transfer.

Version 0.45.1 adds a regression test for two SKF bore corrections and one withheld mass. The source-field comparison permits only these three documented numeric changes; all identities, other numerical fields and raw source bytes remain unchanged.

Version 0.45.2 extends browser regression coverage for catalogue mutations, equivalent-load transfer messages and clearing imported bearing selections. The calculation core and catalogue bytes are unchanged.

Version 0.45.3 tests the two exact SKF 22205 mass overrides, their original geometry and edition-specific notes. The original source SHA-256 and historical prefix tests remain enforced. No calculation or interface layout changes.

Version 0.45.4 tests malformed headers, decimal numeric notation, source URLs, composite identity collisions and family eligibility. All 49 bundled family labels retain their prior eligibility; unknown imported labels are excluded from automated life screening.

Version 0.45.5 adds extreme-load duty-cycle regression cases, stationary high-load segments, disparate revolution counts and explicit speed-mode validation. Finite representable aggregate revolution counts and elapsed durations remain required. These are numerical stress tests, not validated physical operating ranges.

Version 0.45.6 checks representable life outputs despite intermediate overflow and underflow, explicit screening exclusions for unrepresentable outputs, and speed-order warnings. Browser checks cover warning display and mixed valid/out-of-range candidates. Extreme values are arithmetic stress tests, not physically validated operating conditions.

Version 0.45.7 tests diagnostic harmonics and extreme geometry, spreadsheet-safe direct CSV round trips, and recovery of valid saved records. Browser regressions check invalid harmonic results and damaged stored rows.

Version 0.46.0 retains the complete v0.45.7 catalogue byte-for-byte as a prefix and adds 183 URB self-aligning ball bearings. Regression checks cover per-page counts, exact source designations, dimensions, ratings, speed limits and the withheld mass.

Version 0.47.0 preserves the complete v0.46.0 catalogue as a byte-identical prefix and adds 126 URB angular contact ball bearings. Regression checks cover per-page counts, exact variant ratings, geometry, mass and speed limits.

Version 0.48.0 preserves the previous 42,722 records byte-for-byte and adds 177 URB designations. Regression checks cover per-page counts, pair widths, assembly ratings, speed limits and deferred designations.

Version 0.49.0 preserves the previous 42,899 records byte-for-byte and adds 99 URB cylindrical roller bearings. Regression checks cover per-page counts, exact variant ratings, boundary dimensions, lubricant speed limits and facing-page bearing masses.

Version 0.50.0 preserves the previous 42,998 records byte-for-byte and adds 99 URB cylindrical roller bearings. Regression checks cover per-page counts, exact variant ratings, boundary dimensions, lubricant speed limits and facing-page bearing masses.

Version 0.51.0 preserves the previous 43,097 records byte-for-byte and adds 99 URB cylindrical roller bearings. Regression checks cover per-page counts, distinct variant ratings and speeds, dimensions and facing-page masses.

Version 0.52.0 preserves the previous 43,196 records byte-for-byte and adds 99 URB cylindrical roller bearings. Regression checks cover per-page counts, distinct variant ratings and speeds, dimensions and facing-page masses.

Version 0.53.0 preserves the previous 43,295 records byte-for-byte and adds 99 URB cylindrical roller bearings. Tests cover per-page counts, exact variant ratings, widths, lubricant speed limits and facing-page masses.

Version 0.54.0 preserves the previous 43,394 records byte-for-byte and adds 99 URB cylindrical roller bearings. Regression checks cover per-page counts, exact variant ratings, widths, speed limits and facing-page masses.

Version 0.55.0 preserves the previous 43,493 records byte-for-byte and adds 99 URB cylindrical roller bearings. Regression checks cover per-page counts, exact variant ratings, widths, speed limits and facing-page masses.

Version 0.56.0 preserves the previous 43,592 records byte-for-byte and adds 71 URB cylindrical roller bearings. Regression checks cover per-page counts, exact variant ratings, widths, speed limits and facing-page masses.

Version 0.57.0 preserves the previous 43,663 records byte-for-byte and adds 69 URB full complement cylindrical roller bearings. Regression checks cover per-page counts, exact variant ratings, speed limits, facing-page masses and missing optional fields for ambiguous suffixes.

Version 0.58.0 preserves the previous 43,732 records byte-for-byte and adds 68 URB full complement cylindrical roller bearings. Regression checks cover per-page counts, exact variant ratings, speed limits, facing-page masses and exclusion of NJ2336 VH for conflicting dimensions.

Version 0.59.0 preserves the previous 43,800 records byte-for-byte and adds 69 URB full complement cylindrical roller bearings. Regression checks cover per-page counts, exact variant ratings, speed limits, facing-page masses and mass-envelope plausibility.

Version 0.60.0 preserves the previous 43,869 records byte-for-byte and adds 50 URB full complement cylindrical roller bearings. Regression checks cover per-page counts, single- and double-row family labels, exact variant ratings, speed limits, facing-page masses and mass-envelope plausibility.

Version 0.61.0 preserves the previous 43,919 records byte-for-byte and adds 60 URB double-row full complement cylindrical roller bearings. Regression checks cover per-page counts, exact variant ratings, speed limits, facing-page masses and mass-envelope plausibility.

Version 0.62.0 preserves the previous 43,979 records byte-for-byte and adds 60 URB double-row full complement cylindrical roller bearings. Regression checks cover per-page counts, exact variant ratings, lubricant speed limits, facing-page masses and mass-envelope plausibility.

Version 0.63.0 preserves the previous 44,039 records byte-for-byte and adds 45 URB open and sealed double-row full complement cylindrical roller bearings. Regression checks cover page counts, exact variant ratings, grease-only sealed records, facing-page masses, mass-envelope plausibility and exclusion of six questionable source records.

Version 0.64.0 preserves the previous 44,084 records byte-for-byte and adds 91 URB sealed, axle-box and nonstandard cylindrical roller records. Regression checks cover page counts, exact dimensions and ratings, 2B pair width, grease-only speed eligibility, mass-envelope plausibility, excluded ambiguous records and the exact expected speed-warning set.

Version 0.65.0 adds 78 URB nonstandard cylindrical roller bearings and retains all 44,175 prior identities; one prior record, NF5306 NV, has its conflicting speed limits withheld and an explanatory note. Regression checks cover exact page counts, facing-page masses, multi-row family labels, mass-envelope plausibility, speed-limit withholding and exclusion of unresolved source records.

Version 0.66.0 adds 25 URB records and preserves all previous 44,253 records byte-for-byte. Checks cover exact source page counts, dimensions, split grease-only speeds and withheld geometries.

Version 0.67.0 adds 80 URB tapered roller records and preserves all previous 44,278 records byte-for-byte. Checks cover exact source page counts, overall mounting width T, facing-page speed limits and mass, and the withheld mass of 32006 XA.

Version 0.68.0 adds 80 URB tapered roller records and preserves all previous 44,358 records byte-for-byte. Checks cover exact source page counts, overall mounting width T, facing-page speed limits and masses, the withheld mass of 32215 A and the flagged rating of 32321 A.

Version 0.69.0 adds 40 URB standard tapered roller records and preserves all previous 44,438 records byte-for-byte. Checks cover overall mounting width T, facing-page speed limits and masses, distinct T32040 X and T32040 XP5 variants, and exclusion of flanged outer-ring geometries from the standard batch.

Version 0.70.0 adds 72 URB inch-series tapered roller records and preserves all previous 44,478 records byte-for-byte. Checks cover exact source page counts, overall mounting width T, facing-page ratings, speeds and masses, distinct cone/cup pairs, and exclusion of conflicting cone-bore and flanged entries.

Version 0.71.0 adds 67 URB inch-series tapered roller records and preserves all previous 44,550 records byte-for-byte. Checks cover exact source page counts, overall mounting width T, facing-page rating alignment, withheld masses, and exclusion of flanged and unrated assemblies.

Version 0.72.0 adds seven URB tapered roller assemblies and preserves the previous 44,617 records. The browser regression checks all six locales, Farsi direction, canonical filter values, unchanged counts and navigation after switching. The localization layer does not change calculation methods or catalog records.

Version 0.73.0 adds 50 URB spherical roller records and preserves all previous 44,624 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, three withheld masses and two flagged load factors. The multilingual interface is unchanged apart from version metadata.

Version 0.74.0 adds 50 URB spherical roller records and preserves all previous 44,674 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, and the flagged static rating. The multilingual interface is unchanged apart from version metadata.

Version 0.75.0 adds 50 URB spherical roller records and preserves all previous 44,724 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.76.0 adds 50 URB spherical roller records and preserves all previous 44,774 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.77.0 adds 50 URB spherical roller records and preserves all previous 44,824 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.78.0 adds 50 URB spherical roller records and preserves all previous 44,874 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.79.0 adds 50 URB spherical roller records and preserves all previous 44,924 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.80.0 adds 50 URB spherical roller records and preserves all previous 44,974 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.81.0 adds 50 URB spherical roller records and preserves all previous 45,024 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, two unpublished masses and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.82.0 adds 50 URB spherical roller records and preserves all previous 45,074 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, one flagged Y2 factor and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.83.0 adds 50 URB spherical roller records and preserves all previous 45,124 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, two flagged variants and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.84.0 adds 50 URB spherical roller records and preserves all previous 45,174 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.85.0 adds 50 URB spherical roller records and preserves all previous 45,224 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, published radial ratings, facing-page speeds and masses, one withheld speed-limit pair, one withheld mass and flagged ratings, and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.86.0 adds 50 URB spherical roller records and preserves all previous 45,274 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, designation spacing, published radial ratings, facing-page speeds and masses, and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.87.0 adds 50 URB spherical roller records and preserves all previous 45,324 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, designation spacing, one flagged e factor, published radial ratings, facing-page speeds and masses, and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.88.0 adds 50 URB spherical roller records and preserves all previous 45,374 records byte-for-byte. Checks cover exact source page counts, distinct cage and bore variants, one flagged oil speed, published radial ratings, facing-page speeds and masses, and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.89.0 adds 99 URB spherical roller records and preserves all previous 45,424 records byte-for-byte. Checks cover exact source page counts, distinct variants, published radial ratings, facing-page speeds and masses, one deferred designation, two withheld speed-limit pairs, one withheld mass, one flagged oil speed and dimensional mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.90.0 adds 111 URB records and preserves all previous 45,523 records byte-for-byte. Checks cover source page counts, large spherical roller designations with slash bore codes, single-direction thrust ball assembly heights and axial ratings, facing-page masses, speed limits and mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.91.0 adds 105 URB thrust ball records and preserves all previous 45,634 records byte-for-byte. Checks cover source page counts, single- and double-direction assembly heights, axial ratings, four deferred rows, ten withheld masses, one flagged rating pair, speed limits and mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.92.0 adds 93 URB thrust records and preserves all previous 45,739 records byte-for-byte. Checks cover source page counts, axial ratings, complete assembly heights, seven deferred designations, speed limits and mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.93.0 adds 102 URB double-row cylindrical roller records and preserves all previous 45,832 records byte-for-byte. Checks cover source page counts, NN30 and NNU49 variants, radial ratings, lubricant-specific speeds, facing-page masses, flagged rating progressions and mass plausibility. The multilingual interface is unchanged apart from version metadata.

Version 0.94.0 adds nine URB double-direction thrust ball records. Regression checks cover the exact previous catalogue prefix SHA-256, all nine numerical tuples, page references, axial rating basis, and nominal mass bounds.

## Numbered outputs and localization

Browser regression checks are defined for sequential filtered row numbers, print-visible designations, all 49 family labels in all six languages, canonical values, source-note wording, vector geometry and the six independent signature lanes. The engineering engine and both catalogue CSVs are unchanged.

The five non-English dictionaries contain all 49 bundled family labels. An exact-sentence coverage audit of the 31,953 records with nonempty notes identified 16,959 completely covered and 27,249 with at least one covered sentence. Unmapped sentences are deliberately left unchanged; translations are not independently reviewed by native-language technical editors. Source CSV and reviewed CSV remain canonical.

## v0.98.0 — Preliminary lubricant screening

The 151 calculation/catalogue groups and five static/interface groups cover the two reference-viscosity branches, chart bounds and override, independent base-10 versus natural-log Walther interpolation, exact endpoints and monotonicity, ISO VG interval boundaries, verified typical PDS property tuples, OEM-category separation, inclusive κ target limits, custom-input validation, exact requested Persian label and complete scope localization. Browser regression definitions additionally check the translated scope and heading, all screen categories, custom confirmation, results invalidation and localized mode values. Native Windows browser and print checks remain required for release acceptance.
