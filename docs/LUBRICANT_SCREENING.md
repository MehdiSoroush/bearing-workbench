# Preliminary lubricant screening — method and source register

## Scope

The lubricant screen compares viscosity only. The category must already be established by the equipment manufacturer: circulating/bearing oil, hydraulic oil specifically required by the OEM, bearing grease, or explicitly EP-bearing grease. No bearing dimensional match, grade label or viscosity result constitutes approval or an interchangeable-product claim. Grease consistency and additive class are distinct from base-oil viscosity. EP filtering recognizes explicitly designated EP products only; non-EP-tagged examples are not assumed to lack all EP performance.

## Reference viscosity

The reference viscosity ν₁ (mm²/s) is estimated for rolling bearings from mean diameter dₘ=(d+D)/2 (mm) and rotational speed n (rpm):

- n < 1000: ν₁ = 45000 n⁻⁰·⁸³ dₘ⁻⁰·⁵
- n ≥ 1000: ν₁ = 4500 n⁻⁰·⁵ dₘ⁻⁰·⁵

The estimator is bounded to dₘ=10–1000 mm, n=2–100000 rpm and calculated ν₁=3–1000 mm²/s, matching the axes of Schaeffler TPI 301 p.41. A positive manufacturer-supplied ν₁ may override the estimate; the user remains responsible for its applicable bearing, operating conditions and units. The screen does not calculate aISO or change the life module.

Reference: [Schaeffler, Rolling Bearings in Railway Gearboxes, TPI 301, p. 41, equations 10–11](https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/tpi/downloads_8/tpi_301_de_en.pdf#page=41).

## Temperature dependence

For the supplied ν40 and ν100 (mm²/s), approximate the Walther relation as y = ln(ln(ν+0.7)) = A − B ln(T[K]), where T[K]=T[°C]+273.15. Compute y by linear interpolation between the measured/data-sheet endpoints in ln(T), then invert with ν = exp(exp(y))−0.7. The simplified relation neglects the small low-viscosity correction in the generalized ASTM D341 relation; interpolation is restricted to 40–100 °C and 2 ≤ ν100 < ν40 ≤ 10000 mm²/s. Endpoints are returned exactly. No extrapolation, viscosity-index inference or standardized D341 certification is claimed. Grease calculations use base-oil viscosity as a screening approximation, not grease apparent viscosity. Product data are typical values, not batch certificates.

κ = ν(T)/ν₁. Report below target for κ<1, within the preliminary viscosity target for 1≤κ≤4, and above for κ>4. Higher κ is not automatically better; excessive viscosity can increase losses and heating. The target is a practical screening convention, not a universal machine requirement.

References:

- [SKF Evolution, viscosity ratio guidance](https://evolution.skf.com/us/towards-standardization-in-upgrading-industrial-fans-3/).
- [Technical Toolboxes, ASTM D341 viscosity-temperature relations](https://help.technicaltoolboxes.com/knowledge-base/astm-d-341-viscosity-temperature-relations-for-hydrocarbons/).
- [SKF rolling-bearing catalogue, ISO viscosity classification table](https://cdn.skfmediahub.skf.com/api/public/0901d196802809de/pdf_preview_medium/0901d196802809de_pdf_preview_medium.pdf#page=105).
- [NLGI — consistency versus base fluid viscosity](https://www.nlgi.org/faqs/are-base-fluid-viscosity-and-grease-consistency-related/).
- [NLGI — EP definition](https://www.nlgi.org/faqs/what-does-ep-mean-in-the-name-of-a-lubricating-grease/).

For a custom oil input, the ν40 value is compared with standard ISO VG nominal bands (±10%); an unclassified value is not rounded to a nearest grade. A grade band is not a product certification. No grease NLGI classification is inferred. Custom values are unverified and must be accompanied by confirmation of the selected category from the datasheet.

## Source-linked example library

Product data reviewed 2027-01-01. Viscosities are kinematic in mm²/s at the two tabulated temperatures (base oil for grease). Example products are not recommendations, purchase links or endorsements. Confirm current, region-specific product specifications and rights before use or redistribution. The reference library is intentionally small and separate from the 45,943-bearing catalogue.

| Example product | Category | Published class | ν40 | ν100 | Source |
|---|---|---|---:|---:|---|
| Mobil DTE Light | Circulating oil | ISO VG 32 | 31 | 5.5 | [Mobil Named Series, 07-2026](https://www.mobil.com/en-ba/industrial/pds/eu-xx-mobil-dte-oil-named-series) |
| Mobil DTE Medium | Circulating oil | ISO VG 46 | 44.5 | 6.9 | Same PDS |
| Mobil DTE Heavy Medium | Circulating oil | ISO VG 68 | 65.1 | 8.7 | Same PDS |
| Mobil DTE Heavy | Circulating oil | ISO VG 100 | 95.1 | 10.9 | Same PDS |
| Mobil DTE 21 Ultra | OEM-specified hydraulic oil | ISO VG 10 | 10.7 | 2.8 | [Mobil DTE 20 Ultra Series, 10-2026](https://www.mobil.com/en-ae/industrial/pds/gl-xx-mobil-dte-20-ultra-series) |
| Mobil DTE 22 Ultra | OEM-specified hydraulic oil | ISO VG 22 | 21.4 | 4.4 | Same PDS |
| Mobil DTE 24 Ultra | OEM-specified hydraulic oil | ISO VG 32 | 33.4 | 5.8 | Same PDS |
| Mobil DTE 25 Ultra | OEM-specified hydraulic oil | ISO VG 46 | 46.2 | 7.1 | Same PDS |
| Mobil DTE 26 Ultra | OEM-specified hydraulic oil | ISO VG 68 | 68.6 | 8.9 | Same PDS |
| Mobil DTE 27 Ultra | OEM-specified hydraulic oil | ISO VG 100 | 100.2 | 11.9 | Same PDS |
| SKF LGLT 2 | Bearing grease | NLGI 2 | 17 | 3.8 | [SKF LGLT 2](https://www.skf.com/ca/en/products/lubrication-management/lubricants/low-temperature-extremely-high-speed) |
| SKF LGHP 2 | Bearing grease | NLGI 2–3 | 96 | 10.5 | [SKF LGHP 2](https://www.skf.com/mena/products/lubrication-management/lubricants/high-performance-high-temperature) |
| SKF LGMT 2 | Bearing grease | NLGI 2 | 110 | 10 | [SKF LGMT 2](https://www.skf.com/mena/products/lubrication-management/lubricants/general-purpose-nlgi2) |
| SKF LGMT 3 | Bearing grease | NLGI 3 | 125 | 12 | [SKF LGMT 3 data sheet, p.2](https://cdn.skfmediahub.skf.com/api/public/0901d19680063467/pdf_preview_medium/12053_EN_LGMT_3_Product_data_sheet_2025_pdf_preview_medium.pdf#page=2) |
| SKF LGEP 2 | Explicit EP bearing grease | NLGI 2 · EP | 200 | 16 | [SKF LGEP 2](https://www.skf.com/my/products/lubrication-management/lubricants/high-load-extreme-pressure) |

## Limitations and verification

Not modelled: EHL film thickness, pressure-viscosity, thermal balance, churning, starvation, sliding, high-speed grease behavior, viscosity under pressure/shear, oil supply, relubrication interval, contamination, additives, grease compatibility, seals, load, orientation or operating temperature limits. The speed factor is shown for separate OEM review. No automatic choice of grease versus oil. Obtain lubricant and equipment manufacturer approval before use on equipment. The manual viscosity / replenishment calculator remains unchanged.

## Extending the reference library

The current 15 example entries do not impose a product-count limit. A new source-linked entry in `src/engine.js` requires the exact manufacturer/product designation, one supported category, published grade or consistency class, typical kinematic viscosity at 40 and 100 °C (base oil for grease), a traceable manufacturer datasheet URL and an explicit EP classification only when supported by the product documentation. Add the corresponding row, source edition or review date and applicable limitations to this register. Validate the values against the bounded viscosity interpolation method and add category, source and numerical regression tests before release. Prefer verified equipment-specific product data to generic grade assumptions. For products not yet in the library, the confirmed custom-datasheet input can screen a single entry without changing the built-in database.
