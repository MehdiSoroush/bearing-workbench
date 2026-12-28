# Validation — v0.5.0

| Verification area | Scope |
|---|---|
| Automated calculation tests | Analytical examples, invalid input handling, equivalent loads, duty cycles, frequencies, lubrication and selection criteria |
| Catalog integrity | Original SHA-256, row counts, unique identities, schema, numerical-field preservation, source references and retained alternate source observations |
| Data operations | Import validation, duplicate handling, CSV escaping, round-trip consistency and missing speed limits |
| Browser smoke test | Offline initialization, search, dimensional comparison, rating life, duty cycles, screening, diagnostics, lubrication and CSV import |
| Windows build | Compilation of the embedded-HTML launcher |

The calculation and catalog suite contains 29 automated test groups. The original SKF CSV contains 3,911 unique identities. The normalized catalog contains 13,646 unique records and four additional alternate source observations. The build tests compare the normalized rows against the SKF numerical fields, each NTN, NSK and HR 1 source record, and all 25 non-SKF product records.

The Schaeffler tests cover source volumes, printed page ranges, dimensional examples, speed classifications, mass omissions and the exclusion of combined bearings from single-exponent life screening. Browser tests exercise the disabled life control, dimensional comparison and restoration of life transfer when an eligible record is selected.

GitHub Actions records automated browser and Windows build results. Compilation is not equivalent to physical Windows runtime verification. The launcher is unsigned.

Catalog integrity tests do not independently establish the correctness or currency of every published manufacturer value. Coverage varies by manufacturer and family. Engineering applicability remains subject to manufacturer-specific checks and independent review.
