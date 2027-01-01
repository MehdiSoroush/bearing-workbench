# Preliminary lubricant screening — method and source register

## Scope

The lubricant screen compares viscosity only. The category must already be established by the equipment manufacturer: circulating/bearing oil, turbine oil, HM/HLP hydraulic oil, HV/HVLP high-VI hydraulic oil, EP gear/bearing oil, bearing grease, or explicitly EP-bearing grease. The gear category is only for systems explicitly specifying an appropriate gear/EP oil. The four Mobil DTE Named products appear in both circulating and turbine screens because the manufacturer identifies both applications; they are counted once. No bearing dimensional match, grade label or viscosity result constitutes approval or an interchangeable-product claim. Grease consistency and additive class are distinct from base-oil viscosity. EP filtering recognizes explicitly designated EP products only; non-EP-tagged examples are not assumed to lack all EP performance.

## Reference viscosity

The reference viscosity ν₁ (mm²/s) is estimated for rolling bearings from mean diameter dₘ=(d+D)/2 (mm) and rotational speed n (rpm):

- n < 1000: ν₁ = 45000 n⁻⁰·⁸³ dₘ⁻⁰·⁵
- n ≥ 1000: ν₁ = 4500 n⁻⁰·⁵ dₘ⁻⁰·⁵

The estimator is bounded to dₘ=10–1000 mm, n=2–100000 rpm and calculated ν₁=3–1000 mm²/s, matching the axes of Schaeffler TPI 301 p.41. A positive manufacturer-supplied ν₁ may override the estimate; the user remains responsible for its applicable bearing, operating conditions and units. The screen does not calculate aISO or change the life module.

Reference: [Schaeffler, Rolling Bearings in Railway Gearboxes, TPI 301, p. 41, equations 10–11](https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/tpi/downloads_8/tpi_301_de_en.pdf#page=41).

## Temperature dependence

For the supplied ν40 and ν100 (mm²/s), approximate the Walther relation as y = ln(ln(ν+0.7)) = A − B ln(T[K]), where T[K]=T[°C]+273.15. Compute y by linear interpolation between the measured/data-sheet endpoints in ln(T), then invert with ν = exp(exp(y))−0.7. The simplified relation neglects the small low-viscosity correction in the generalized ASTM D341 relation; interpolation is restricted to 40–100 °C and 2 ≤ ν100 < ν40 ≤ 10000 mm²/s. Endpoints are returned exactly. A user may explicitly enable exploratory extrapolation to 20–120 °C for circulating, turbine and hydraulic oils only. Values at 20–39.999 or 100.001–120 °C are estimates, not ordinary matches; results outside 2–10000 mm²/s are excluded individually and labeled. Gear and grease remain at 40–100 °C; the former includes products with a published 100 °C upper service temperature. The optional range is a software modeling guard, not an ASTM limit, a product-specific validated curve, a pour-point recommendation or a service-temperature approval. No standardized D341 certification or viscosity-index inference is claimed. See [ASTM D341 scope](https://store.astm.org/d0341-20r25.html). Grease calculations use base-oil viscosity as a screening approximation, not grease apparent viscosity. Product data are typical values, not batch certificates.

κ = ν(T)/ν₁. Report below target for κ<1, within the preliminary viscosity target for 1≤κ≤4, and above for κ>4. Higher κ is not automatically better; excessive viscosity can increase losses and heating. The target is a practical screening convention, not a universal machine requirement.

References:

- [SKF Evolution, viscosity ratio guidance](https://evolution.skf.com/us/towards-standardization-in-upgrading-industrial-fans-3/).
- [Technical Toolboxes, ASTM D341 viscosity-temperature relations](https://help.technicaltoolboxes.com/knowledge-base/astm-d-341-viscosity-temperature-relations-for-hydrocarbons/).
- [SKF rolling-bearing catalogue, ISO viscosity classification table](https://cdn.skfmediahub.skf.com/api/public/0901d196802809de/pdf_preview_medium/0901d196802809de_pdf_preview_medium.pdf#page=105).
- [NLGI — consistency versus base fluid viscosity](https://www.nlgi.org/faqs/are-base-fluid-viscosity-and-grease-consistency-related/).
- [NLGI — EP definition](https://www.nlgi.org/faqs/what-does-ep-mean-in-the-name-of-a-lubricating-grease/).

For a custom oil input, the ν40 value is compared with standard ISO VG nominal bands (±10%); an unclassified value is not rounded to a nearest grade. A grade band is not a product certification. No grease NLGI classification is inferred. Custom values are unverified and must be accompanied by confirmation of the selected category from the datasheet.

## Source-linked example library

Product data reviewed 2027-01-01. Viscosities are kinematic in mm²/s at the two tabulated temperatures (base oil for grease). Example products are not recommendations, purchase links or endorsements. Confirm current, region-specific product specifications and rights before use or redistribution. The reference library contains 97 unique records (92 oils and 5 greases) and is separate from the 45,943-bearing catalogue.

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

### Wave 111 expansion: 82 additional oil products

The following tables preserve manufacturer values as published, not calculated or rounded from ISO VG. Values marked approximate in the source (Klüber) remain approximate. All sources were reviewed 2027-01-01. A family-level document may have different regional editions; check the current applicable sheet.

| Manufacturer / family | Application | Source edition or locator |
|---|---|---|
| Shell Morlina S2 B | Circulating | Shell PDS, 22 Jan 2011, property table p. 2 |
| FUCHS RENOLIN DTA | CL/HL circulating | Industrial Lubricants Product Program 2026, pp. 15–16 |
| Shell Turbo T | Turbine | Shell Marine digital pocket book 2026, printed p. 29 |
| TotalEnergies PRESLIA | Turbine | Official Türkiye turbine-oil product table |
| FUCHS RENOLIN ETERNA | Turbine | Individual manufacturer product pages |
| Castrol Perfecto T | Turbine | PDS, 10 Apr 2024, p. 2 |
| Shell Tellus S3 M | HM/HLP hydraulic | Shell Marine pocket book, printed p. 22 |
| Shell Tellus S2 VX | HV hydraulic | Shell Marine pocket book, printed p. 22 |
| TotalEnergies EQUIVIS ZS | HV/HVLP hydraulic | PDS, 9 Dec 2019 |
| TotalEnergies AZOLLA ZS | HM/HLP hydraulic | PDS, 6 Oct 2020 |
| FUCHS RENOLIN B | HM/HLP hydraulic | Official Spanish product page |
| Castrol Hyspin AWS | HM/HLP hydraulic | Belgian French product data sheet, p. 2 |
| Shell Omala S2 GX | EP gear/bearing system | Shell Marine pocket book, printed p. 23 |
| FUCHS RENOLIN CLP | CLP gear/bearing system | Industrial Lubricants Product Program 2026, Gear and Circulating Oils table |
| Klüberoil GEM 1 N | CLP gear/bearing system | PDS, 11 Aug 2021, pp. 4–5; approximate viscosities, upper service temperature 100 °C |

| Manufacturer | Product | Application | Published class | ν40 | ν100 | Source |
|---|---|---|---|---:|---:|---|
| Shell | Shell Morlina S2 B 32 | circulating · Circulating oil | ISO VG 32 | 32 | 5.5 | [Manufacturer source](https://www.epc.shell.com/DocumentManagement/BlobDocumentDownload?DocId=76579238) |
| Shell | Shell Morlina S2 B 46 | circulating · Circulating oil | ISO VG 46 | 46 | 6.8 | [Manufacturer source](https://www.epc.shell.com/DocumentManagement/BlobDocumentDownload?DocId=76579238) |
| Shell | Shell Morlina S2 B 68 | circulating · Circulating oil | ISO VG 68 | 68 | 8.8 | [Manufacturer source](https://www.epc.shell.com/DocumentManagement/BlobDocumentDownload?DocId=76579238) |
| Shell | Shell Morlina S2 B 100 | circulating · Circulating oil | ISO VG 100 | 100 | 11.2 | [Manufacturer source](https://www.epc.shell.com/DocumentManagement/BlobDocumentDownload?DocId=76579238) |
| Shell | Shell Morlina S2 B 150 | circulating · Circulating oil | ISO VG 150 | 150 | 15 | [Manufacturer source](https://www.epc.shell.com/DocumentManagement/BlobDocumentDownload?DocId=76579238) |
| Shell | Shell Morlina S2 B 220 | circulating · Circulating oil | ISO VG 220 | 220 | 18.3 | [Manufacturer source](https://www.epc.shell.com/DocumentManagement/BlobDocumentDownload?DocId=76579238) |
| Shell | Shell Morlina S2 B 320 | circulating · Circulating oil | ISO VG 320 | 320 | 25 | [Manufacturer source](https://www.epc.shell.com/DocumentManagement/BlobDocumentDownload?DocId=76579238) |
| Shell | Shell Morlina S2 B 460 | circulating · Circulating oil | ISO VG 460 | 460 | 30 | [Manufacturer source](https://www.epc.shell.com/DocumentManagement/BlobDocumentDownload?DocId=76579238) |
| FUCHS | FUCHS RENOLIN DTA 10 | circulating · CL / HL | ISO VG 10 | 10 | 2.6 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| FUCHS | FUCHS RENOLIN DTA 22 | circulating · CL / HL | ISO VG 22 | 22 | 4.2 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| FUCHS | FUCHS RENOLIN DTA 32 | circulating · CL / HL | ISO VG 32 | 32 | 5.4 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| FUCHS | FUCHS RENOLIN DTA 46 | circulating · CL / HL | ISO VG 46 | 46 | 6.8 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| FUCHS | FUCHS RENOLIN DTA 68 | circulating · CL / HL | ISO VG 68 | 68 | 8.7 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| FUCHS | FUCHS RENOLIN DTA 100 | circulating · CL / HL | ISO VG 100 | 100 | 11.2 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| Shell | Shell Turbo T 32 | turbine · Turbine oil | ISO VG 32 | 32 | 5.45 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Turbo T 46 | turbine · Turbine oil | ISO VG 46 | 46 | 6.9 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Turbo T 68 | turbine · Turbine oil | ISO VG 68 | 68 | 8.95 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Turbo T 100 | turbine · Turbine oil | ISO VG 100 | 100 | 11.7 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| TotalEnergies | TotalEnergies PRESLIA 32 | turbine · Turbine oil | ISO VG 32 | 32 | 5.48 | [Manufacturer source](https://tr.totalenergies.com/kurumsal/endustriyel-cozumler/enerji/buhar-ve-gaz-turbinleri) |
| TotalEnergies | TotalEnergies PRESLIA 46 | turbine · Turbine oil | ISO VG 46 | 46 | 6.94 | [Manufacturer source](https://tr.totalenergies.com/kurumsal/endustriyel-cozumler/enerji/buhar-ve-gaz-turbinleri) |
| TotalEnergies | TotalEnergies PRESLIA 68 | turbine · Turbine oil | ISO VG 68 | 68 | 9.01 | [Manufacturer source](https://tr.totalenergies.com/kurumsal/endustriyel-cozumler/enerji/buhar-ve-gaz-turbinleri) |
| TotalEnergies | TotalEnergies PRESLIA 100 | turbine · Turbine oil | ISO VG 100 | 100 | 11.4 | [Manufacturer source](https://tr.totalenergies.com/kurumsal/endustriyel-cozumler/enerji/buhar-ve-gaz-turbinleri) |
| FUCHS | FUCHS RENOLIN ETERNA 32 | turbine · Turbine oil | ISO VG 32 | 32 | 5.8 | [Manufacturer source](https://www.fuchs.com/de/en/product/product/149187-RENOLIN-ETERNA-32/) |
| FUCHS | FUCHS RENOLIN ETERNA 46 | turbine · Turbine oil | ISO VG 46 | 46 | 7.6 | [Manufacturer source](https://www.fuchs.com/de/en/product/product/149191-renolin-eterna-46/) |
| FUCHS | FUCHS RENOLIN ETERNA 68 | turbine · Turbine oil | ISO VG 68 | 68 | 9.5 | [Manufacturer source](https://www.fuchs.com/de/en/product/product/149195-RENOLIN-ETERNA-68/) |
| Castrol | Castrol Perfecto T 32 | turbine · Turbine oil | ISO VG 32 | 32 | 5.3 | [Manufacturer source](https://msdspds.castrol.com/bpglis/FusionPDS.nsf/Files/6D7FC71D2EF420A880258AFB003AB666/%24File/wepp-d48n2d.pdf) |
| Castrol | Castrol Perfecto T 46 | turbine · Turbine oil | ISO VG 46 | 46 | 6.7 | [Manufacturer source](https://msdspds.castrol.com/bpglis/FusionPDS.nsf/Files/6D7FC71D2EF420A880258AFB003AB666/%24File/wepp-d48n2d.pdf) |
| Castrol | Castrol Perfecto T 68 | turbine · Turbine oil | ISO VG 68 | 68 | 8.6 | [Manufacturer source](https://msdspds.castrol.com/bpglis/FusionPDS.nsf/Files/6D7FC71D2EF420A880258AFB003AB666/%24File/wepp-d48n2d.pdf) |
| Shell | Shell Tellus S3 M 46 | hydraulic · HM / HLP | ISO VG 46 | 46 | 6.8 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Tellus S2 VX 15 | hydraulic-hv · HV | ISO VG 15 | 15 | 3.7 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Tellus S2 VX 22 | hydraulic-hv · HV | ISO VG 22 | 22 | 4.8 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Tellus S2 VX 32 | hydraulic-hv · HV | ISO VG 32 | 32 | 6.1 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Tellus S2 VX 46 | hydraulic-hv · HV | ISO VG 46 | 46 | 7.9 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Tellus S2 VX 68 | hydraulic-hv · HV | ISO VG 68 | 68 | 10.5 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Tellus S2 VX 100 | hydraulic-hv · HV | ISO VG 100 | 100 | 14 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| TotalEnergies | TotalEnergies EQUIVIS ZS 15 | hydraulic-hv · HV | ISO VG 15 | 15 | 3.7 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731ta7yezh9xuypgany/original%2Cdefault) |
| TotalEnergies | TotalEnergies EQUIVIS ZS 22 | hydraulic-hv · HV | ISO VG 22 | 22 | 5.1 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731ta7yezh9xuypgany/original%2Cdefault) |
| TotalEnergies | TotalEnergies EQUIVIS ZS 32 | hydraulic-hv · HV | ISO VG 32 | 32 | 6.5 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731ta7yezh9xuypgany/original%2Cdefault) |
| TotalEnergies | TotalEnergies EQUIVIS ZS 46 | hydraulic-hv · HV | ISO VG 46 | 46 | 8.4 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731ta7yezh9xuypgany/original%2Cdefault) |
| TotalEnergies | TotalEnergies EQUIVIS ZS 68 | hydraulic-hv · HV | ISO VG 68 | 68 | 11.2 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731ta7yezh9xuypgany/original%2Cdefault) |
| TotalEnergies | TotalEnergies EQUIVIS ZS 100 | hydraulic-hv · HV | ISO VG 100 | 100 | 15.6 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731ta7yezh9xuypgany/original%2Cdefault) |
| TotalEnergies | TotalEnergies AZOLLA ZS 10 | hydraulic · HM / HLP | ISO VG 10 | 10 | 2.7 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731tah8uuurieyyotye/original%2Cdefault) |
| TotalEnergies | TotalEnergies AZOLLA ZS 22 | hydraulic · HM / HLP | ISO VG 22 | 22 | 4.5 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731tah8uuurieyyotye/original%2Cdefault) |
| TotalEnergies | TotalEnergies AZOLLA ZS 32 | hydraulic · HM / HLP | ISO VG 32 | 32 | 5.7 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731tah8uuurieyyotye/original%2Cdefault) |
| TotalEnergies | TotalEnergies AZOLLA ZS 46 | hydraulic · HM / HLP | ISO VG 46 | 46 | 7.2 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731tah8uuurieyyotye/original%2Cdefault) |
| TotalEnergies | TotalEnergies AZOLLA ZS 68 | hydraulic · HM / HLP | ISO VG 68 | 68 | 9.3 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731tah8uuurieyyotye/original%2Cdefault) |
| TotalEnergies | TotalEnergies AZOLLA ZS 100 | hydraulic · HM / HLP | ISO VG 100 | 100 | 11.9 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731tah8uuurieyyotye/original%2Cdefault) |
| TotalEnergies | TotalEnergies AZOLLA ZS 150 | hydraulic · HM / HLP | ISO VG 150 | 150 | 15.3 | [Manufacturer source](https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731tah8uuurieyyotye/original%2Cdefault) |
| FUCHS | FUCHS RENOLIN B 3 | hydraulic · HM / HLP | ISO VG 10 | 10 | 2.6 | [Manufacturer source](https://www.fuchs.com/es/en/product/product/22531-RENOLIN-B-Series/) |
| FUCHS | FUCHS RENOLIN B 5 | hydraulic · HM / HLP | ISO VG 22 | 22 | 4.4 | [Manufacturer source](https://www.fuchs.com/es/en/product/product/22531-RENOLIN-B-Series/) |
| FUCHS | FUCHS RENOLIN B 10 | hydraulic · HM / HLP | ISO VG 32 | 32 | 5.5 | [Manufacturer source](https://www.fuchs.com/es/en/product/product/22531-RENOLIN-B-Series/) |
| FUCHS | FUCHS RENOLIN B 15 | hydraulic · HM / HLP | ISO VG 46 | 46 | 6.9 | [Manufacturer source](https://www.fuchs.com/es/en/product/product/22531-RENOLIN-B-Series/) |
| FUCHS | FUCHS RENOLIN B 20 | hydraulic · HM / HLP | ISO VG 68 | 68 | 8.8 | [Manufacturer source](https://www.fuchs.com/es/en/product/product/22531-RENOLIN-B-Series/) |
| FUCHS | FUCHS RENOLIN B 30 | hydraulic · HM / HLP | ISO VG 100 | 100 | 11.1 | [Manufacturer source](https://www.fuchs.com/es/en/product/product/22531-RENOLIN-B-Series/) |
| FUCHS | FUCHS RENOLIN B 40 | hydraulic · HM / HLP | ISO VG 150 | 150 | 14.5 | [Manufacturer source](https://www.fuchs.com/es/en/product/product/22531-RENOLIN-B-Series/) |
| Castrol | Castrol Hyspin AWS 22 | hydraulic · HM / HLP | ISO VG 22 | 22 | 4.25 | [Manufacturer source](https://msdspds.castrol.com/bpglis/FusionPDS.nsf/Files/7564DF67AB93692080257796002FD0F2/%24File/Hyspin%20AWS.pdf) |
| Castrol | Castrol Hyspin AWS 32 | hydraulic · HM / HLP | ISO VG 32 | 32 | 5.4 | [Manufacturer source](https://msdspds.castrol.com/bpglis/FusionPDS.nsf/Files/7564DF67AB93692080257796002FD0F2/%24File/Hyspin%20AWS.pdf) |
| Castrol | Castrol Hyspin AWS 46 | hydraulic · HM / HLP | ISO VG 46 | 46 | 6.65 | [Manufacturer source](https://msdspds.castrol.com/bpglis/FusionPDS.nsf/Files/7564DF67AB93692080257796002FD0F2/%24File/Hyspin%20AWS.pdf) |
| Castrol | Castrol Hyspin AWS 68 | hydraulic · HM / HLP | ISO VG 68 | 68 | 8.6 | [Manufacturer source](https://msdspds.castrol.com/bpglis/FusionPDS.nsf/Files/7564DF67AB93692080257796002FD0F2/%24File/Hyspin%20AWS.pdf) |
| Shell | Shell Omala S2 GX 68 | gear · EP gear oil | ISO VG 68 | 68 | 8.7 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Omala S2 GX 100 | gear · EP gear oil | ISO VG 100 | 100 | 11.3 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Omala S2 GX 150 | gear · EP gear oil | ISO VG 150 | 150 | 14.8 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Omala S2 GX 220 | gear · EP gear oil | ISO VG 220 | 220 | 19 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Omala S2 GX 320 | gear · EP gear oil | ISO VG 320 | 320 | 24.2 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Omala S2 GX 460 | gear · EP gear oil | ISO VG 460 | 460 | 30.6 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| Shell | Shell Omala S2 GX 680 | gear · EP gear oil | ISO VG 680 | 680 | 42.1 | [Manufacturer source](https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf) |
| FUCHS | FUCHS RENOLIN CLP 68 | gear · CLP | ISO VG 68 | 68 | 8.7 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| FUCHS | FUCHS RENOLIN CLP 100 | gear · CLP | ISO VG 100 | 100 | 11.3 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| FUCHS | FUCHS RENOLIN CLP 150 | gear · CLP | ISO VG 150 | 150 | 14.5 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| FUCHS | FUCHS RENOLIN CLP 220 | gear · CLP | ISO VG 220 | 220 | 18.9 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| FUCHS | FUCHS RENOLIN CLP 320 | gear · CLP | ISO VG 320 | 320 | 24 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| FUCHS | FUCHS RENOLIN CLP 460 | gear · CLP | ISO VG 460 | 460 | 30.4 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| FUCHS | FUCHS RENOLIN CLP 680 | gear · CLP | ISO VG 680 | 680 | 40 | [Manufacturer source](https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/) |
| Klüber | Klüberoil GEM 1-46 N | gear · CLP | ISO VG 46 | 46 | 7 | [Manufacturer source](https://www.klueber.com/ecoma/files/Kl%C3%BCberoil_GEM_1_N_pt.pdf) |
| Klüber | Klüberoil GEM 1-68 N | gear · CLP | ISO VG 68 | 68 | 9 | [Manufacturer source](https://www.klueber.com/ecoma/files/Kl%C3%BCberoil_GEM_1_N_pt.pdf) |
| Klüber | Klüberoil GEM 1-100 N | gear · CLP | ISO VG 100 | 100 | 11 | [Manufacturer source](https://www.klueber.com/ecoma/files/Kl%C3%BCberoil_GEM_1_N_pt.pdf) |
| Klüber | Klüberoil GEM 1-150 N | gear · CLP | ISO VG 150 | 150 | 15 | [Manufacturer source](https://www.klueber.com/ecoma/files/Kl%C3%BCberoil_GEM_1_N_pt.pdf) |
| Klüber | Klüberoil GEM 1-220 N | gear · CLP | ISO VG 220 | 220 | 19 | [Manufacturer source](https://www.klueber.com/ecoma/files/Kl%C3%BCberoil_GEM_1_N_pt.pdf) |
| Klüber | Klüberoil GEM 1-320 N | gear · CLP | ISO VG 320 | 320 | 25 | [Manufacturer source](https://www.klueber.com/ecoma/files/Kl%C3%BCberoil_GEM_1_N_pt.pdf) |
| Klüber | Klüberoil GEM 1-460 N | gear · CLP | ISO VG 460 | 460 | 30 | [Manufacturer source](https://www.klueber.com/ecoma/files/Kl%C3%BCberoil_GEM_1_N_pt.pdf) |
| Klüber | Klüberoil GEM 1-680 N | gear · CLP | ISO VG 680 | 680 | 37 | [Manufacturer source](https://www.klueber.com/ecoma/files/Kl%C3%BCberoil_GEM_1_N_pt.pdf) |
| Klüber | Klüberoil GEM 1-1000 N | gear · CLP | ISO VG 1000 | 1000 | 48 | [Manufacturer source](https://www.klueber.com/ecoma/files/Kl%C3%BCberoil_GEM_1_N_pt.pdf) |

## Limitations and verification

Not modelled: EHL film thickness, pressure-viscosity, thermal balance, churning, starvation, sliding, high-speed grease behavior, viscosity under pressure/shear, oil supply, relubrication interval, contamination, additives, grease compatibility, seals, load, orientation or operating temperature limits. The speed factor is shown for separate OEM review. No automatic choice of grease versus oil. Obtain lubricant and equipment manufacturer approval before use on equipment. The manual viscosity / replenishment calculator remains unchanged.

## Extending the reference library

The current 97 example entries do not impose a product-count limit. A new source-linked entry in `src/engine.js` requires the exact manufacturer/product designation, one supported category, published grade or consistency class, typical kinematic viscosity at 40 and 100 °C (base oil for grease), a traceable manufacturer datasheet URL and an explicit EP classification only when supported by the product documentation. Add the corresponding row, source edition or review date and applicable limitations to this register. Validate the values against the bounded viscosity interpolation method and add category, source and numerical regression tests before release. Prefer verified equipment-specific product data to generic grade assumptions. For products not yet in the library, the confirmed custom-datasheet input can screen a single entry without changing the built-in database.
