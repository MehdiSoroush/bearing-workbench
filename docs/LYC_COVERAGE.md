# LYC catalogue coverage audit

This checkpoint compares the v0.40.0 bundled catalog with the [2016 LYC Bearings General Catalogue](https://bearingfactory.es/products/LYC-Catalogue.pdf). The audit covers all 179 facing spreads from printed pages 97–454. It counts LYC designations by source PDF page and checks the corresponding printed left-page number. The bearing-data chapter on printed pages 1–96 and the rolling-element component tables from page 455 onward sit outside this assembled-bearing audit.

| Result | Count |
|---|---:|
| LYC designations linked to 2016 source spreads | 3,821 |
| LYC designations sourced from the archived edition | 62 |
| LYC designations sourced from the online catalogue | 1 |
| Total LYC designations | 3,884 |
| Spreads with one or more linked records | 139 |
| Product or component-table spreads with zero linked records | 16 |
| Section contents, introductions and methods spreads | 24 |

A spread can contain linked records and unresolved rows. The spread ledger counts designations sourced from the 2016 edition. It does not estimate the number of unverified variants or use the spread count as a measure of designation completeness. Detailed exclusions are in [catalog provenance](CATALOG_PROVENANCE.md#lyc). The shared [catalogue references](CATALOG_REFERENCES.md) supply the links used by the app.

## Deferred catalogue gaps

The LYC catalogue pass is closed at 3,884 verified designations. Revisit these gaps when exact manufacturer data or the required mounting dimensions are available.

- DXN6304 and DXN6304-2RS require an exact LYC product reference. The printed corresponding designation points to a different size.
- The [51230 online product row](https://www.lycbearing.com/products/thrust-ball-bearings/single-direction-thrust-ball-bearingswith-flat-back-face/) confirms the bore, outside diameter, ratings and speeds. Its assembly height field is blank. The [2016 catalogue](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=191) prints 5 mm, so the mounting height remains pending an exact LYC drawing or specification.
- The [hub, pump and clutch tables](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=209), [universal joint tables](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=128) and [specialty table on pages 453–454](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=230) require matching rated manufacturer data. Raceway-only needle assemblies and rod ends require mounting dimensions specific to their construction.

## One-way clutch recovery

The [DX62/DXN62 table](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=217) contributes 24 designations on printed pages 427–428. The matching [archived GMN FK/FKN tables](https://www.precise-rotation.ru/_ld/0/30_GMN_____GMN.pdf#page=2) give the same load figures in newtons. The import converts those LYC figures to kN and preserves the LYC torque and published limiting speed. Two DXN6304 variants remain pending.

## Self-aligning ball recovery

The [archived LYC General Catalogue](https://pioneerbearings.com/LYC%20General%20Catalog.pdf#page=106) supplies 62 designations corresponding to the 2016 table on printed pages 145–146. Every imported value comes from printed pages D-3–D-5 of the archive. The 2016 table was used to match present designations and boundary dimensions. It contributes zero direct records in the spread ledger below. The [LYC online self-aligning catalogue](https://www.lycbearing.com/products/self-aligning-ball-bearings/) contributes the exact 1206TN1 designation, bringing the recovery from other LYC sources to 63 designations.

## Metric double-row recovery

The five metric B/C spreads on printed pages 329–338 now contribute 123 rated assemblies. The drawings show B across the whole assembly and C across the outer ring. Both readings were checked against the PDF table. The other 22 observed rows were held. Twelve lack a verified present designation or fall outside the checked designation patterns. Seven lack a required mounting dimension or rating. Three flag a bore or width conflict. These are row-level counts for this recovery batch.

## Inch-series double-row recovery

The two spreads on printed pages 339–342 now contribute 26 assemblies. One additional row repeats the existing rated designation EE420800D/421450. Eleven rows remain pending. Six lack a verified present designation, two lack overall width B, and three require assembly or component designation confirmation.

## NNF double-row recovery

The [NNF table on pages 199–200](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=103) contributes eight assemblies with both ring widths. Six rows lack one ring width. Resolve the overall envelope from an exact product drawing before importing those rows.

## Long cylindrical roller recovery

The [long cylindrical roller table on pages 253–254](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=130) contributes four assemblies with an explicit present designation and both ring widths. Ten rows lack inner ring width b. Another row lists only a legacy designation. Their mounting or identity evidence remains incomplete.

## Large-bore angular contact recovery

The [single-bearing](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=142) and [matched-pair](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=149) tables contribute three designations each. Two single-bearing rows lack confirmed overall width. The matched pairs retain the printed speeds in their notes pending an exact single-bearing cross-check.

## Spread ledger

| Printed pages | PDF page | Product table or section | Linked designations | Coverage or next check |
|---|---:|---|---:|---|
| [97–98](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=52) | 52 | Deep groove ball introduction | 0 | Reference |
| [99–100](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=53) | 53 | Deep groove ball introduction | 0 | Reference |
| [101–102](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=54) | 54 | Deep groove ball, open | 35 | Linked records |
| [103–104](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=55) | 55 | Deep groove ball, open | 33 | Linked records |
| [105–106](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=56) | 56 | Deep groove ball, open | 34 | Linked records |
| [107–108](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=57) | 57 | Deep groove ball, open | 33 | Linked records |
| [109–110](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=58) | 58 | Deep groove ball, open | 32 | Linked records |
| [111–112](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=59) | 59 | Deep groove ball, open | 33 | Linked records |
| [113–114](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=60) | 60 | Deep groove ball, open | 30 | Linked records |
| [115–116](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=61) | 61 | Deep groove ball, open | 28 | Linked records |
| [117–118](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=62) | 62 | Deep groove ball, open | 26 | Linked records |
| [119–120](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=63) | 63 | Deep groove ball, open | 3 | Linked records |
| [121–122](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=64) | 64 | Deep groove ball, snap-ring groove | 33 | Linked records |
| [123–124](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=65) | 65 | Deep groove ball, snap-ring groove | 35 | Linked records |
| [125–126](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=66) | 66 | Deep groove ball, snap-ring groove | 6 | Linked records |
| [127–128](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=67) | 67 | Deep groove ball, shielded | 35 | Linked records |
| [129–130](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=68) | 68 | Deep groove ball, shielded | 37 | Linked records |
| [131–132](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=69) | 69 | Deep groove ball, shielded | 31 | Linked records |
| [133–134](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=70) | 70 | Deep groove ball, sealed | 37 | Linked records |
| [135–136](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=71) | 71 | Deep groove ball, sealed | 38 | Linked records |
| [137–138](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=72) | 72 | Deep groove ball, sealed | 38 | Linked records |
| [139–140](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=73) | 73 | Deep groove ball, sealed | 19 | Linked records |
| [141–142](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=74) | 74 | Self-aligning ball introduction | 0 | Reference |
| [143–144](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=75) | 75 | Self-aligning ball introduction | 0 | Reference |
| [145–146](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=76) | 76 | Self-aligning ball | 0 | 62 designations sourced from the archived edition. 1206TN1 sourced from the online catalogue |
| [147–148](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=77) | 77 | Self-aligning ball | 16 | Linked records |
| [149–150](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=78) | 78 | Cylindrical roller introduction and methods | 0 | Reference |
| [151–152](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=79) | 79 | Cylindrical roller introduction and methods | 0 | Reference |
| [153–154](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=80) | 80 | Cylindrical roller introduction and methods | 0 | Reference |
| [155–156](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=81) | 81 | Single-row cylindrical roller | 32 | Linked records |
| [157–158](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=82) | 82 | Single-row cylindrical roller | 38 | Linked records |
| [159–160](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=83) | 83 | Single-row cylindrical roller | 39 | Linked records |
| [161–162](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=84) | 84 | Single-row cylindrical roller | 38 | Linked records |
| [163–164](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=85) | 85 | Single-row cylindrical roller | 38 | Linked records |
| [165–166](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=86) | 86 | Single-row cylindrical roller | 36 | Linked records |
| [167–168](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=87) | 87 | Single-row cylindrical roller | 34 | Linked records |
| [169–170](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=88) | 88 | Single-row cylindrical roller | 36 | Linked records |
| [171–172](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=89) | 89 | Single-row cylindrical roller | 36 | Linked records |
| [173–174](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=90) | 90 | Single-row cylindrical roller | 32 | Linked records |
| [175–176](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=91) | 91 | Single-row cylindrical roller | 26 | Linked records |
| [177–178](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=92) | 92 | Single-row cylindrical roller | 22 | Linked records |
| [179–180](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=93) | 93 | Single-row cylindrical roller | 20 | Linked records |
| [181–182](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=94) | 94 | Single-row cylindrical roller | 5 | Linked records |
| [183–184](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=95) | 95 | Flanged cylindrical roller | 25 | Linked records |
| [185–186](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=96) | 96 | Flanged cylindrical roller | 15 | Linked records |
| [187–188](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=97) | 97 | Flanged cylindrical roller | 5 | Linked records |
| [189–190](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=98) | 98 | Double-row cylindrical roller, NN and NNU | 16 | Linked records |
| [191–192](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=99) | 99 | Double-row cylindrical roller, NN and NNU | 25 | Linked records |
| [193–194](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=100) | 100 | Double-row cylindrical roller, NN and NNU | 30 | Linked records |
| [195–196](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=101) | 101 | Double-row cylindrical roller, NN and NNU | 28 | Linked records |
| [197–198](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=102) | 102 | Double-row cylindrical roller, NN and NNU | 3 | Linked records |
| [199–200](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=103) | 103 | Double-row cylindrical roller, NNF | 8 | Linked records |
| [201–202](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=104) | 104 | Four-row cylindrical roller | 20 | Linked records |
| [203–204](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=105) | 105 | Four-row cylindrical roller | 18 | Linked records |
| [205–206](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=106) | 106 | Four-row cylindrical roller | 19 | Linked records |
| [207–208](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=107) | 107 | Four-row cylindrical roller | 9 | Linked records |
| [209–210](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=108) | 108 | Spherical roller introduction and methods | 0 | Reference |
| [211–212](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=109) | 109 | Spherical roller introduction and methods | 0 | Reference |
| [213–214](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=110) | 110 | Spherical roller introduction and methods | 0 | Reference |
| [215–216](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=111) | 111 | Spherical roller, cylindrical and tapered bore | 61 | Linked records |
| [217–218](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=112) | 112 | Spherical roller, cylindrical and tapered bore | 62 | Linked records |
| [219–220](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=113) | 113 | Spherical roller, cylindrical and tapered bore | 63 | Linked records |
| [221–222](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=114) | 114 | Spherical roller, cylindrical and tapered bore | 58 | Linked records |
| [223–224](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=115) | 115 | Spherical roller, cylindrical and tapered bore | 60 | Linked records |
| [225–226](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=116) | 116 | Spherical roller, cylindrical and tapered bore | 64 | Linked records |
| [227–228](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=117) | 117 | Spherical roller, cylindrical and tapered bore | 68 | Linked records |
| [229–230](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=118) | 118 | Spherical roller, cylindrical and tapered bore | 62 | Linked records |
| [231–232](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=119) | 119 | Spherical roller, cylindrical and tapered bore | 43 | Linked records |
| [233–234](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=120) | 120 | Spherical roller, cylindrical and tapered bore | 37 | Linked records |
| [235–236](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=121) | 121 | Split spherical roller | 17 | Linked records |
| [237–238](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=122) | 122 | Needle roller and universal joint introduction | 0 | Reference |
| [239–240](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=123) | 123 | Needle roller and universal joint introduction | 0 | Reference |
| [241–242](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=124) | 124 | Needle roller, single-row inner-ring designs | 22 | Linked records |
| [243–244](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=125) | 125 | Needle roller, single-row inner-ring designs | 5 | Linked records |
| [245–246](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=126) | 126 | Needle roller, raceway dimensions | 0 | Verify mounting conventions for inner-ring-free designs |
| [247–248](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=127) | 127 | Needle roller, double-row inner-ring designs | 6 | Linked records |
| [249–250](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=128) | 128 | Universal joint bearings | 0 | Basic ratings absent |
| [251–252](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=129) | 129 | Universal joint bearings | 0 | Basic ratings absent |
| [253–254](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=130) | 130 | Long cylindrical roller | 4 | Linked records |
| [255–256](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=131) | 131 | Long cylindrical roller and cage assemblies | 0 | Component table. Basic ratings absent |
| [257–258](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=132) | 132 | Angular contact ball introduction and methods | 0 | Reference |
| [259–260](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=133) | 133 | Angular contact ball introduction and methods | 0 | Reference |
| [261–262](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=134) | 134 | Angular contact ball introduction and methods | 0 | Reference |
| [263–264](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=135) | 135 | Angular contact ball, singles | 26 | Linked records |
| [265–266](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=136) | 136 | Angular contact ball, singles | 31 | Linked records |
| [267–268](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=137) | 137 | Angular contact ball, singles | 34 | Linked records |
| [269–270](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=138) | 138 | Angular contact ball, singles | 34 | Linked records |
| [271–272](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=139) | 139 | Angular contact ball, singles | 33 | Linked records |
| [273–274](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=140) | 140 | Angular contact ball, singles | 24 | Linked records |
| [275–276](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=141) | 141 | Angular contact ball, singles | 9 | Linked records |
| [277–278](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=142) | 142 | Angular contact ball, large-bore singles | 3 | Linked records |
| [279–280](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=143) | 143 | Angular contact ball, matched pairs | 91 | Linked records |
| [281–282](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=144) | 144 | Angular contact ball, matched pairs | 86 | Linked records |
| [283–284](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=145) | 145 | Angular contact ball, matched pairs | 90 | Linked records |
| [285–286](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=146) | 146 | Angular contact ball, matched pairs | 93 | Linked records |
| [287–288](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=147) | 147 | Angular contact ball, matched pairs | 74 | Linked records |
| [289–290](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=148) | 148 | Angular contact ball, matched pairs | 16 | Linked records |
| [291–292](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=149) | 149 | Angular contact ball, large-bore matched pairs | 3 | Linked records |
| [293–294](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=150) | 150 | Four-point contact ball | 7 | Linked records |
| [295–296](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=151) | 151 | Four-point contact ball | 19 | Linked records |
| [297–298](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=152) | 152 | Tapered roller introduction and methods | 0 | Reference |
| [299–300](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=153) | 153 | Tapered roller introduction and methods | 0 | Reference |
| [301–302](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=154) | 154 | Tapered roller introduction and methods | 0 | Reference |
| [303–304](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=155) | 155 | Single-row tapered roller, metric | 34 | Linked records |
| [305–306](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=156) | 156 | Single-row tapered roller, metric | 32 | Linked records |
| [307–308](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=157) | 157 | Single-row tapered roller, metric | 31 | Linked records |
| [309–310](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=158) | 158 | Single-row tapered roller, metric | 31 | Linked records |
| [311–312](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=159) | 159 | Single-row tapered roller, metric | 30 | Linked records |
| [313–314](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=160) | 160 | Single-row tapered roller, metric | 30 | Linked records |
| [315–316](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=161) | 161 | Single-row tapered roller, metric | 29 | Linked records |
| [317–318](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=162) | 162 | Single-row tapered roller, metric | 27 | Linked records |
| [319–320](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=163) | 163 | Single-row tapered roller, metric | 23 | Linked records |
| [321–322](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=164) | 164 | Single-row tapered roller, inch | 19 | Linked records |
| [323–324](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=165) | 165 | Single-row tapered roller, inch | 24 | Linked records |
| [325–326](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=166) | 166 | Single-row tapered roller, inch | 17 | Linked records |
| [327–328](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=167) | 167 | Single-row tapered roller, inch | 15 | Linked records |
| [329–330](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=168) | 168 | Double-row tapered roller, metric, B/C tables | 18 | Linked records |
| [331–332](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=169) | 169 | Double-row tapered roller, metric, B/C tables | 27 | Linked records |
| [333–334](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=170) | 170 | Double-row tapered roller, metric, B/C tables | 28 | Linked records |
| [335–336](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=171) | 171 | Double-row tapered roller, metric, B/C tables | 27 | Linked records |
| [337–338](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=172) | 172 | Double-row tapered roller, metric, B/C tables | 23 | Linked records |
| [339–340](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=173) | 173 | Double-row tapered roller, inch, B/C tables | 17 | Linked records |
| [341–342](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=174) | 174 | Double-row tapered roller, inch, B/C tables | 9 | Linked records |
| [343–344](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=175) | 175 | Double-row tapered roller, T/B tables | 17 | Linked records |
| [345–346](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=176) | 176 | Double-row tapered roller, T/B tables | 12 | Linked records |
| [347–348](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=177) | 177 | Double-row tapered roller, T/B tables | 12 | Linked records |
| [349–350](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=178) | 178 | Double-row tapered roller, T/B tables | 1 | Linked records |
| [351–352](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=179) | 179 | Double-row tapered roller, T/B tables | 3 | Linked records |
| [353–354](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=180) | 180 | Four-row tapered roller, metric | 25 | Linked records |
| [355–356](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=181) | 181 | Four-row tapered roller, metric | 30 | Linked records |
| [357–358](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=182) | 182 | Four-row tapered roller, metric | 21 | Linked records |
| [359–360](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=183) | 183 | Four-row tapered roller, metric | 14 | Linked records |
| [361–362](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=184) | 184 | Four-row tapered roller, inch | 19 | Linked records |
| [363–364](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=185) | 185 | Four-row tapered roller, inch | 17 | Linked records |
| [365–366](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=186) | 186 | Four-row tapered roller, inch | 16 | Linked records |
| [367–368](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=187) | 187 | Thrust ball introduction and methods | 0 | Reference |
| [369–370](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=188) | 188 | Thrust ball introduction and methods | 0 | Reference |
| [371–372](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=189) | 189 | Thrust ball, single direction | 32 | Linked records |
| [373–374](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=190) | 190 | Thrust ball, single direction | 33 | Linked records |
| [375–376](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=191) | 191 | Thrust ball, single direction | 31 | Linked records |
| [377–378](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=192) | 192 | Thrust ball, single direction | 20 | Linked records |
| [379–380](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=193) | 193 | Thrust ball, single direction | 28 | Linked records |
| [381–382](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=194) | 194 | Thrust ball, single direction | 14 | Linked records |
| [383–384](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=195) | 195 | Thrust ball, double direction | 6 | Linked records |
| [385–386](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=196) | 196 | Angular contact thrust ball | 23 | Linked records |
| [387–388](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=197) | 197 | Angular contact thrust ball | 9 | Linked records |
| [389–390](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=198) | 198 | Thrust roller introduction and methods | 0 | Reference |
| [391–392](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=199) | 199 | Thrust roller introduction and methods | 0 | Reference |
| [393–394](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=200) | 200 | Cylindrical roller thrust | 21 | Linked records |
| [395–396](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=201) | 201 | Cylindrical roller thrust | 26 | Linked records |
| [397–398](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=202) | 202 | Cylindrical roller thrust | 18 | Linked records |
| [399–400](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=203) | 203 | Tapered roller thrust | 12 | Linked records |
| [401–402](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=204) | 204 | Spherical roller thrust | 26 | Linked records |
| [403–404](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=205) | 205 | Spherical roller thrust | 31 | Linked records |
| [405–406](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=206) | 206 | Spherical roller thrust | 27 | Linked records |
| [407–408](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=207) | 207 | Spherical roller thrust | 6 | Linked records |
| [409–410](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=208) | 208 | Hub, redirection, pump and clutch contents | 0 | Reference |
| [411–412](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=209) | 209 | Hub units | 0 | Basic ratings absent |
| [413–414](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=210) | 210 | Hub units and redirection bearings | 0 | Basic ratings absent |
| [415–416](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=211) | 211 | Pump bearings | 0 | Basic ratings absent |
| [417–418](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=212) | 212 | Clutch bearings | 0 | Basic ratings absent |
| [419–420](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=213) | 213 | Clutch bearings | 0 | Basic ratings absent |
| [421–422](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=214) | 214 | Clutch bearings | 0 | Basic ratings absent |
| [423–424](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=215) | 215 | Other special bearings contents | 0 | Reference |
| [425–426](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=216) | 216 | Yoke and stud track rollers | 24 | Linked records |
| [427–428](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=217) | 217 | One-way bearings, DX62 and DXN62 | 24 | Linked records. DXN6304 variants pending |
| [429–430](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=218) | 218 | One-way bearings, DX400 and DX8000 | 0 | Torque tables. Basic ratings absent |
| [431–432](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=219) | 219 | One-way bearings, DX400 and DX8000 | 0 | Torque tables. Basic ratings absent |
| [433–434](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=220) | 220 | Radial spherical plain bearings | 43 | Linked records |
| [435–436](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=221) | 221 | Radial spherical plain bearings | 22 | Linked records |
| [437–438](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=222) | 222 | Radial spherical plain bearings | 14 | Linked records |
| [439–440](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=223) | 223 | Angular contact spherical plain bearings | 17 | Linked records |
| [441–442](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=224) | 224 | Thrust spherical plain bearings | 8 | Linked records |
| [443–444](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=225) | 225 | Spherical plain rod ends | 0 | Threaded mounting geometry needs a separate representation |
| [445–446](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=226) | 226 | Spherical plain rod ends | 0 | Threaded mounting geometry needs a separate representation |
| [447–448](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=227) | 227 | Thin-section ball bearings | 28 | Linked records |
| [449–450](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=228) | 228 | Thin-section ball bearings | 20 | Linked records |
| [451–452](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=229) | 229 | Thin-section four-point contact ball bearings | 10 | Linked records |
| [453–454](https://bearingfactory.es/products/LYC-Catalogue.pdf#page=230) | 230 | FPXU, CRB and other specialty bearings | 0 | Basic ratings absent |
