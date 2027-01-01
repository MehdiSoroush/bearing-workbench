# Bearing Workbench user guide

Bearing Workbench supports bearing lookup, preliminary screening, fatigue calculations and maintenance training. The offline app includes the bundled catalog.

## Open the app

1. Extract the entire release ZIP to a folder.
2. On Windows, double-click `Open Bearing Workbench.cmd`. On any platform, open `dist/BearingWorkbench.html` in a browser.
3. Start in **Catalog explorer**. The app runs offline. Opening a manufacturer source link requires internet access.

## Find and check a bearing

1. Search for the designation, including its suffix. Use **Manufacturer** and **Family** to narrow the results. Use **Bore d** when the bearing has an inner-ring bore.
2. Select the matching row. Check the dimensions, dynamic and static ratings, speed basis, variant notes and linked source. Read the manufacturer’s drawing for the exact fit and axial dimensions. Catalogue audit notes identify uncertain optional fields. A withheld field is unavailable, not zero. Use `dist/catalog_reviewed.csv` or the application export for engineering work; `dist/catalog.csv` preserves earlier source observations for traceability. Stud and shaft-raceway designs identify their mounting dimension in the details.
3. Use **Compare dimensions** for matching bore, outside diameter and width. Confirm clearance, cage, seal, tolerances, arrangement, lubrication and load capability before substituting a bearing. A matching envelope is one part of that check.
4. Use **Use in life** to transfer ratings for an eligible bearing. Enter the actual operating values and verify the rating basis. Combined bearings and other specialized designs may require the manufacturer’s method or separate component calculations.

## Try a rating-life calculation

In **Catalog explorer**, select manufacturer **SKF** and open the exact **6205** record. Choose **Use in life**. The bundled 2018 catalog entry supplies C = 14.8 kN and C₀ = 7.8 kN. Enter the following illustrative inputs.

| Input | Value |
|---|---:|
| Equivalent dynamic load P | 2 kN |
| Equivalent static load P₀ | 2 kN |
| Speed | 1,500 rpm |
| Target basic life | 4,000 h |
| Minimum static safety | 1.5 |
| Reliability factor a₁ | 1 |
| Life modification factor aISO | 1 |

Select **Calculate life**. The basic rating life is approximately **4,502 h**, and static safety is **3.9**. This example uses assumed loads and factors. For an actual application, obtain the load factors for the specific bearing, bearing arrangement and load ratio. Enter them in **Equivalent load helper**, then select **Transfer P and P₀** before recalculating. Verify the manufacturer’s lubrication and temperature limits for the working conditions.

## Choose a tool for your task

| Tool | What to enter and what to check |
|---|---|
| **Candidate screening** | Enter the bore, maximum outside diameter and width, loads, speed, target life, static safety and applicable speed basis. Treat results as a shortlist and verify load factors for each candidate. Enable the unknown-speed option when you want to review candidates whose applicable limit still needs confirmation. |
| **Variable duty cycle** | Enter duration, speed, equivalent dynamic load and static load for each segment. Check the highest segment speed against the actual bearing limit. Stationary segments contribute to the peak static load and elapsed time. |
| **Failure frequencies** | Enter verified rolling-element count, element diameter, pitch diameter, contact angle and shaft speed. Compare the calculated orders with measured spectra. The estimates assume a fixed outer ring, rotating inner ring and ideal rolling. |
| **Lubrication** | Enter operating viscosity, required viscosity, outside diameter, width and speed. Use the manufacturer’s required viscosity at operating conditions. The grease estimate applies to side-fed replenishment. |
| **Methods & references** | Review the calculation assumptions and open the catalog bibliography. The record details link to the edition or product sheet used for that record. |

Use mm for dimensions, kN for loads and ratings, rpm for speed, kg for catalog mass, and mm²/s for kinematic viscosity. A blank speed field means the applicable value is unavailable. Use the lubricant-specific limit where supplied and keep thermal reference speeds separate from limiting speeds.

## Import, export and retain your work

1. In **Catalog management**, use **Download CSV template**. Match the header names and units in the [data schema](docs/DATA_SCHEMA.md).
2. Choose a default manufacturer if your file has no brand column. Select the CSV, confirm your authorization, then select **Validate & import**. Review the reported errors and duplicates. Existing brand and designation pairs take precedence. Use decimal or scientific notation without units or thousands separators. Unrecognized family labels can be stored but are not eligible for automated rating life or screening.
3. Use **Export results CSV** for the current catalog filter or **Export all records** for the workspace. Imported records use browser-local storage where available. Export an authorized backup before clearing imports, switching browsers or moving the app.
4. Use **Print / Save PDF** for a copy of the active view. Keep the operating inputs, exact product designation and source edition with your results.

Before selecting or replacing a bearing, confirm the current manufacturer specification and the machine’s fit, load, speed, temperature and lubrication requirements. The project is for education, research and engineering training. Obtain any permissions required to use, reproduce or redistribute manufacturer catalog data. See the [catalog references](docs/CATALOG_REFERENCES.md) and [calculation methods](docs/METHODS.md).

For backup, retain the original exported CSV without editing it in a spreadsheet. The application preserves escaped text on direct reimport when the optional `bw_escaped_fields` column is present. If saved imports are damaged, valid records are recovered when possible and a recovery warning is shown; export the recovered records before closing.

## Interface language

Choose English, فارسی, Français, Deutsch, Español or 简体中文 using the selector at the top right. Language changes do not alter inputs, manufacturer records, numeric units or CSV output. The interface localization covers navigation and core controls; source notes, detailed warnings, charts and technical documentation remain in English.
