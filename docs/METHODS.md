# Calculation methods and applicability

## Life and static safety
ISO 281 basic rating life: L10 = (C/P)^p million revolutions; L10h = 1e6 L10 / (60 n). Use p=3 for ball bearings or 10/3 for roller bearings. Consistent kN units are required. The C rating must correspond to one million revolutions. Adjusted life is L10h × a1 × aISO; the user supplies independently verified factors. Required C is P × (60 n target_hours / 1e6)^(1/p). Static safety per the ISO 76 framework uses s0 = C0/P0, with required C0 = target_s0 × P0.

Equivalent P = X Fr + Y Fa and P0 = X0 Fr + Y0 Fa, with optional radial floor for P0. Obtain factors and case definitions from the manufacturer. The helper is not a universal combined-load model.

## Variable duty
Define t_i in hours, n_i in rpm. P_eq = [sum(n_i t_i P_i^p)/sum(n_i t_i)]^(1/p); n_mean = sum(n_i t_i)/sum(t_i); P0_peak = max(P0_i). Applies to repeated identical duty profiles and linear cumulative fatigue approximation with constant rating and bearing type. Stationary intervals contribute to clock time and static peak, but no revolutions. No shock, fretting, thermal or transient effects are modeled.

## Defect kinematics
With shaft frequency f = n/60, z = rolling-element count, r = element diameter / pitch diameter and contact angle alpha: FTF = f(1-r cos alpha)/2, BPFO = z FTF, BPFI = z f(1+r cos alpha)/2, BSF = f(1-r² cos² alpha)/(2r). Double BSF may correspond to element impacts. Requires true internal geometry, fixed outer ring, rotating inner ring and ideal no-slip kinematics. No vibration amplitude prediction.

## Lubrication
Kappa = operating viscosity / reference viscosity. Side-fed grease replenishment estimate G = 0.005 D B grams (D and B in mm). The formula is not a housing fill or universal relubrication quantity. Geometric circumferential speed calculated from OD is not actual raceway speed.

## Screening
Searches the local records with matching bore and mounting envelope, basic life, static safety, and applicable catalog limiting speed. Unknown speed limits are excluded by default. Equivalent loads may be different for different candidates; input verification is essential. Results are ordered by basic rating life, not by an engineering preference or guaranteed interchangeability.

A single life exponent applies only to a family identified as either ball or roller. A combined INA NKIA or NKIB assembly has a radial needle roller component (p = 10/3) and an axial ball component (p = 3). The application excludes such assemblies from automatic life transfer and candidate screening. Assess each component with the corresponding rating and equivalent load. The catalog detail and dimensional comparison retain the axial data in the record note.

For a matched angular contact pair, calculate equivalent loads for the complete arrangement using manufacturer data for DB (back-to-back), DF (face-to-face) or DT (tandem). The catalog already provides the pair ratings and overall mounting width. Applying a second multiplier to the dynamic rating or width would double-count the pair.

For the LYC flat-back single-direction thrust ball bearings, select the Thrust ball family when screening and enter verified equivalent axial loads for P and P0. The ratings apply to axial loading in the supported direction. Check minimum axial load and load direction against the manufacturer data.

Use the Double-direction thrust ball or Angular contact thrust ball family filter for the corresponding LYC bearings. Verify the supported load directions and equivalent-load factors for the specific arrangement. The published contact angle is recorded in the catalog details.

Use the Cylindrical roller thrust family filter when screening the corresponding LYC bearings. Verify the supported load direction, equivalent axial loads and minimum axial load for the specific arrangement.

Use the Tapered roller thrust family filter for the corresponding LYC bearings. Verify the supported load directions and equivalent axial loads for the specific bearing arrangement.

Use the Spherical roller thrust family filter for the corresponding LYC bearings. Verify the manufacturer load factors, permitted radial-to-axial load ratio, and minimum axial load for the specific bearing.

For yoke-type track rollers, use the published bearing load ratings with the applicable equivalent load. Verify permissible track load, track material and contact geometry separately.

Stud-type track rollers require verification of the stud fit, permissible stud load, track contact and lubrication. The application provides catalogue lookup and data export for these designations.

Spherical plain bearings use sliding contact. The app provides lookup, dimensional comparison and export for these designations. Use the manufacturer’s spherical plain bearing method to evaluate life, sliding velocity, permissible load, tilt and lubrication.

Use the exact LYC thin-section bearing designation when selecting ratings and speed limits. For four-point contact designs, verify the applicable equivalent-load factors and permissible loading arrangement with the manufacturer.

## References

See [Catalogue references](CATALOG_REFERENCES.md) for all catalogue documents and supplemental publications.

- ISO 281, Rolling bearings — Dynamic load ratings and rating life.
- ISO 76, Rolling bearings — Static load ratings.
- SKF Rolling bearings, publication 17000/1 EN: https://cdn.skfmediahub.skf.com/api/public/0901d196802809de/pdf_preview_medium/Rolling_bearings_-_17000_1_EN_pdf_preview_medium.pdf
- SKF Spectrum Analysis: https://cdn.skfmediahub.skf.com/api/public/0901d1968024acef/pdf_preview_medium/0901d1968024acef_pdf_preview_medium.pdf

Not certified; independently verify operating conditions, catalog variant, fits, clearance, tolerances, arrangement, lubrication, temperature, contamination, minimum loads, axial loads, misalignment and actual operating speed before decisions.

Numerical safeguards: all reported life outputs must be positive finite numbers. Intermediate overflow or underflow can be recovered in logarithmic form. Screening reports candidates that cannot be evaluated within this range separately from valid matches. A reported grease speed above the reported oil speed triggers a manufacturer-confirmation warning, without modifying either rating or changing the speed pass criterion.

### Preliminary lubricant viscosity screening

See [lubricant methods and source register](LUBRICANT_SCREENING.md) for the reference-viscosity equation, bounded temperature interpolation, product source register and limitations.
