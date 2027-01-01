# Catalogue review — v0.95.0

The selected v1.0 catalogue scope contains 45,943 unique records, 16 manufacturers and 49 family labels. C&U is deferred pending an accessible manufacturer catalogue. New manufacturer coverage is not required for the interface development phase.

## Review policy

`dist/catalog.csv` is the source-preserved normalized archive. `dist/catalog_reviewed.csv` contains the same identities and core dimensions/ratings, with conservative audit notes and withheld optional values. The offline application embeds the reviewed view and its exports use that view. No new numerical values have been inferred.

A mass screening threshold of 105% of the solid steel annular envelope (density 7,850 kg/m³) is a review trigger, not a physical bound for every assembly or material. Thirteen marginal mass observations remain visible with a confirmation note. A grease speed greater than the oil speed is a review trigger; seven such pairs remain visible with a confirmation note. These 20 retained observations have not been independently source-certified in this review.

## Source-confirmed observations withheld pending resolution

| Manufacturer and designation | Original observation | Reviewed value | Source and reason |
|---|---|---|---|
| URB 72830CMA | Mass 3.363 kg | Unavailable | [URB v.15_2019, p. 145](https://static.ticimax.cloud/79038/uploads/dosyalar/kataloglar/urb-rulman-katalogu.pdf#page=145): printed 150 × 190 × 24 mm and 3.363 kg. Nominal solid steel envelope approximately 2.012 kg. |
| LYC 306/22 | Grease 7500 rpm; oil 1000 rpm | Both unavailable | [LYC 2016, printed pp. 303–304, PDF p. 155](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=155): both speeds appear as printed. Neither replacement nor the erroneous field can be established. |

No substitute values are inferred. Missing speeds follow the existing unknown-speed selection rule; any provisional candidate requiring unknown-speed inclusion must be checked against the manufacturer. The archived values and source links are retained for traceability. The review does not certify the catalogue or remove the requirement for current manufacturer data, licensing and user acceptance.
