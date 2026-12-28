# Validation — v0.2.0

| Verification area | Scope |
|---|---|
| Automated calculation tests | Analytical examples, invalid input handling, equivalent loads, duty cycles, frequencies, lubrication and selection criteria |
| Catalog integrity | Original SHA-256, row counts, unique identities, schema, numerical-field preservation, source references and retained alternate source observations |
| Data operations | Import validation, duplicate handling, CSV escaping, round-trip consistency and missing speed limits |
| Browser smoke test | Offline initialization, search, dimensional comparison, rating life, duty cycles, screening, diagnostics, lubrication and CSV import |
| Windows build | Compilation of the embedded-HTML launcher |

The calculation and catalog suite contains 19 automated test groups. The original SKF CSV contains 3,911 unique identities; the normalized catalog contains 3,936 unique records and four additional alternate source observations. The original data fields and catalog page references are preserved.

GitHub Actions records automated browser and Windows build results. Compilation is not equivalent to physical Windows runtime verification. The launcher is unsigned.

Catalog integrity tests do not independently establish the correctness or currency of every published manufacturer value. Non-SKF data represents a limited source-linked sample. Engineering applicability remains subject to manufacturer-specific checks and independent review.
