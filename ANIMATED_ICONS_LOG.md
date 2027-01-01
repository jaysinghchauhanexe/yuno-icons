# Yuno Animated Icons — Choreography & Style Registry

> Living record of every animated icon in `yuno-icons` (`2,248` total icons (`2,199` Lucide-derived + `49` Tabler Brand & Social)): which batches are thoughtfully hand-choreographed vs. pending decomposition, what style archetype each icon uses, and exactly how each part moves.

---

## 1. Animation Style & System Spec

| Property | Standard |
| :--- | :--- |
| **Visual Language** | Monochrome `24×24` vector strokes, `fill="none"`, `stroke="currentColor"`, `strokeLinecap="round"`, `strokeLinejoin="round"` |
| **Default Dimensions** | `size={28}`, `strokeWidth={1.75}` |
| **Master Speed Token** | `DEFAULT_DURATION_MS = 420` (`duration` prop in ms, scaled through `useMotionTokens(duration)`) |
| **Easing Tokens** | Arrival/settle `EASE_OUT_CURVE = [0.22, 1, 0.36, 1]` · Travel/mechanical `EASE_IN_OUT_CURVE = [0.45, 0, 0.55, 1]` |
| **Anchor & Pivot Rule** | Exact SVG coordinates via `pivot(x, y)` (`transformBox: "view-box"`) — never bare `"center"` |
| **Accessibility** | `initial={false}` on every `<motion.*>` node + automatic `INSTANT` (`duration: 0`) under `useReducedMotion()` |
| **Source Fidelity** | Verbatim SVG paths from `packages/yuno-icons/src/generated.ts` (`Lu` pack) — zero invented clutter |

### Motion Style Archetypes

1. **Part Split** — Anchor the structural body/rail/frame statically; move only the functional sub-part (flap, lid, block, dot, cursor).
2. **Part Split · Hinge / Axle** — Pivot lids, needles, bells, or dials strictly around their physical joint or center `(cx, cy)`.
3. **Transfer / Mask** — Move arrows, files, or payloads along their directional vector inside a `useId()` `<clipPath>` boundary.
4. **Draw & Trace** — Smooth left-to-right / path-order `pathLength` reveal for checkmarks, letters, waveforms, and badges.
5. **Compound Badge** — Keep the host icon 100% still; animate only the isolated modifier (`+`, `-`, `×`, `!`, `cog`) around its own corner center `(cx, cy)`.
6. **Signal / Equalizer Wave** — Stagger bars, ripples, rays, or smoke wisps sequentially with proportional `baseSec` offsets.
7. **Off / Slash** — Hold or slightly dim the muted host silhouette while drawing/snapping the diagonal cut stroke.
8. **Directional Gesture** — Clean directional glide along an arrow's own vector (only for indivisible single-object directional shapes).

---

---

## 2. Category Summary

**Total Animated Icons:** **2,248 / 2,248** (categorized using inferCategory from pp/data/icons.ts)

| Category | Icons | Share |
| :--- | ---: | ---: |
| **Interface** | 1589 | 72.3% |
| **Arrows** | 113 | 5.1% |
| **Commerce** | 49 | 2.2% |
| **Communication** | 15 | 0.7% |
| **Media** | 31 | 1.4% |
| **Files & Folders** | 18 | 0.8% |
| **Development** | 28 | 1.3% |
| **Security** | 22 | 1.0% |
| **Users** | 22 | 1.0% |
| **Devices** | 8 | 0.4% |
| **Weather & Nature** | 38 | 1.7% |
| **Maps & Travel** | 17 | 0.8% |
| **Shapes** | 249 | 11.3% |
| **Brand & Social** | 49 | 2.2% |

---

## 3. Detailed Per-Icon Log (By Category)

### Interface (1589 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | A Large Small | `ALargeSmallIcon` | Part Split · Typography Scale | The large A expands from its baseline (6.5, 16) while the small A contracts from its baseline (18.5, 16) to accentuate size contrast. |
| 2 | Activity | `ActivityIcon` | Draw & Trace | Waveform path draw |
| 3 | Ad | `AdIcon` | Draw & Trace | The outer ad card frame stays anchored while the inner A and d glyphs trace sequentially with pathLength. |
| 4 | Air Vent | `AirVentIcon` | Part Split · Airflow | The vent casing stays fixed as the louver slat drops (+1.1px) and both air curls billow downward from the outlet. |
| 5 | Airplay | `AirplayIcon` | Part Split · Broadcast | The display bezel stays anchored while the cast triangle rises (-2.0px) into the screen opening. |
| 6 | Alarm Clock | `AlarmClockIcon` | Part Split · Hinge / Axle | Body tilt, hand advance |
| 7 | Alarm Clock Off | `AlarmClockOffIcon` | Off / Slash | The clock silhouette dims gently (0.75) while the diagonal slash draws cleanly across with pathLength. |
| 8 | Alarm Smoke | `AlarmSmokeIcon` | Part Split · Staggered Rise | The ceiling smoke detector housing stays anchored while the three smoke wisps rise toward the sensor with staggered wave timing. |
| 9 | Align Center | `AlignCenterIcon` | Part Split | Center-anchored reflow |
| 10 | Align Center Horizontal | `AlignCenterHorizontalIcon` | Part Split · Axis Alignment | The horizontal axis line stays anchored while top and bottom block halves converge inward (±1.6px) toward center with left-to-right stagger. |
| 11 | Align Center Vertical | `AlignCenterVerticalIcon` | Part Split · Axis Alignment | The vertical axis line stays anchored while left and right block halves converge inward (±1.6px) toward center with top-to-bottom stagger. |
| 12 | Align End Horizontal | `AlignEndHorizontalIcon` | Part Split · Axis Alignment | The bottom alignment rail stays fixed while both blocks drop downward (+2.2px) to meet it, staggered left-to-right. |
| 13 | Align End Vertical | `AlignEndVerticalIcon` | Part Split · Axis Alignment | The right alignment rail stays anchored while both horizontal bars slide rightward (+2.2px) to flush against it, staggered top-to-bottom. |
| 14 | Align Horizontal Distribute | `AlignHorizontalDistributeCenterIcon` | Part Split | Bars separate ±1.4px along rails |
| 15 | Align Horizontal Distribute End | `AlignHorizontalDistributeEndIcon` | Part Split · Distribution Snap | The right-edge distribution guides stay anchored while both blocks pull back and snap flush against them, staggered left-to-right. |
| 16 | Align Horizontal Distribute Start | `AlignHorizontalDistributeStartIcon` | Part Split · Distribution Snap | The left-edge distribution guides stay anchored while both blocks pull right and snap flush against them, staggered left-to-right. |
| 17 | Align Horizontal Justify Center | `AlignHorizontalJustifyCenterIcon` | Part Split · Axis Alignment | The center vertical axis stays fixed while the left and right blocks slide inward (±2.0px) to pack toward center. |
| 18 | Align Horizontal Justify End | `AlignHorizontalJustifyEndIcon` | Part Split · Axis Alignment | The right boundary line stays anchored while both blocks slide rightward (+2.2px) to pack against it, right block leading. |
| 19 | Align Horizontal Justify Start | `AlignHorizontalJustifyStartIcon` | Part Split · Axis Alignment | The left boundary line stays anchored while both blocks slide leftward (-2.2px) to pack against it, left block leading. |
| 20 | Align Horizontal Space Around | `AlignHorizontalSpaceAroundIcon` | Part Split · Space Distribution | The outer horizontal bounds expand outward (±1.6px) while the centered block scales slightly (1.08) around (12, 12). |
| 21 | Align Horizontal Space Between | `AlignHorizontalSpaceBetweenIcon` | Part Split · Space Distribution | The left block with its rail shifts -1.5px and the right block with its rail shifts +1.5px to widen the space between them. |
| 22 | Align Left | `AlignLeftIcon` | Part Split | Left-anchored line reflow |
| 23 | Align Start Horizontal | `AlignStartHorizontalIcon` | Part Split | Bars snap -2.2px to top rail staggered |
| 24 | Align Start Vertical | `AlignStartVerticalIcon` | Part Split · Axis Alignment | The left alignment rail stays anchored while both horizontal bars slide leftward (-2.2px) to flush against it, staggered top-to-bottom. |
| 25 | Align Vertical Distribute Center | `AlignVerticalDistributeCenterIcon` | Part Split · Space Distribution | The horizontal center guide ticks remain anchored while the top and bottom bars separate vertically (±1.4px). |
| 26 | Align Vertical Distribute End | `AlignVerticalDistributeEndIcon` | Part Split · Distribution Snap | The bottom-edge distribution rails stay anchored while both bars lift and snap flush down onto them, staggered top-to-bottom. |
| 27 | Align Vertical Distribute Start | `AlignVerticalDistributeStartIcon` | Part Split · Distribution Snap | The top-edge distribution rails stay anchored while both bars drop and snap flush up onto them, staggered top-to-bottom. |
| 28 | Align Vertical Justify Center | `AlignVerticalJustifyCenterIcon` | Part Split · Axis Alignment | The center horizontal axis stays fixed while the top and bottom bars slide inward (±2.0px) to pack toward center. |
| 29 | Align Vertical Justify End | `AlignVerticalJustifyEndIcon` | Part Split · Alignment Rail | Bottom alignment rail stays fixed while both blocks settle downward toward it in staggered sequence. |
| 30 | Align Vertical Justify Start | `AlignVerticalJustifyStartIcon` | Part Split · Alignment Rail | Top alignment rail stays fixed while both blocks lift upward toward it in staggered sequence. |
| 31 | Align Vertical Space | `AlignVerticalSpaceAroundIcon` | Part Split | Rails part ±1.6px as block pulses |
| 32 | Align Vertical Space Between | `AlignVerticalSpaceBetweenIcon` | Part Split · Alignment Rail | Top and bottom rail-and-block pairs part outward in opposite directions to widen the gap between them. |
| 33 | Ambulance | `AmbulanceIcon` | Part Split · Vehicle Drive | Ambulance glides forward on grounded wheels while the cabin settles on suspension and the cross pulses at (8, 10). |
| 34 | Ampersand | `AmpersandIcon` | Draw & Trace | The calligraphic ampersand loop draws smoothly followed by the horizontal crossbar trace. |
| 35 | Ampersands | `AmpersandsIcon` | Draw & Trace | Both ampersands trace in left-to-right sequence with a subtle emphasis around each glyph's own center. |
| 36 | Amphora | `AmphoraIcon` | Mechanical Axle | The flat pedestal base remains anchored at y=22 while the vessel and handles rock softly around their base contact. |
| 37 | Anchor | `AnchorIcon` | Mechanical Axle | Pendulum sway suspended from the top shackle ring |
| 38 | Angle | `AngleIcon` | Draw & Trace | The L-shaped axes stay anchored while the measurement arc sweeps across from the vertical arm to the baseline. |
| 39 | Antenna | `AntennaIcon` | Part Split · Signal Wave | The mast and horizontal crossbar remain grounded while the four angled elements pulse in a left-to-right signal wave. |
| 40 | Anvil | `AnvilIcon` | Directional Gesture | Anvil strikes down 1.8px onto base |
| 41 | Aperture | `ApertureIcon` | Mechanical Axle | Iris blades rotate one crisp 30° detent. |
| 42 | App Window | `AppWindowIcon` | Part Split | Window titlebar dividers slide left smoothly |
| 43 | App Window Mac | `AppWindowMacIcon` | Part Split · Stagger Cascade | The window frame stays grounded while the three header dots ripple upward left-to-right in a crisp cascade. |
| 44 | Apple | `AppleIcon` | Part Split · Hinge & Frame | The apple rocks gently on its resting base while the stem springs around its top dimple socket. |
| 45 | Archive | `ArchiveIcon` | Part Split | Top lid lifts cleanly while box stays grounded. |
| 46 | Armchair | `ArmchairIcon` | Part Split · Cushion & Frame | Both legs stay planted on the floor while the seat cushion and backrest compress downward with a slight cushion lag. |
| 47 | Armenian Dram | `ArmenianDramIcon` | Draw & Trace | The arched dram stem draws first, followed by both horizontal currency bars stroking across in sequence. |
| 48 | Arrow Big Down | `ArrowBigDownIcon` | Transfer Glide | The directional arrow thrusts downward +3.2px along its pointing axis and returns smoothly to rest. |
| 49 | Arrow Big Down Dash | `ArrowBigDownDashIcon` | Part Split | Big arrow drives down 2.8px past dash |
| 50 | Arrow Big Left | `ArrowBigLeftIcon` | Transfer Glide | The directional arrow glides leftward -3.2px along its pointing axis and returns cleanly to rest. |
| 51 | Arrow Big Left Dash | `ArrowBigLeftDashIcon` | Part Split · Transfer Glide | The trailing dash anchors and pulses vertically at (20, 12) while the arrow launches leftward -3.0px. |
| 52 | Arrow Big Right | `ArrowBigRightIcon` | Transfer Glide | The directional arrow glides rightward +3.2px along its pointing axis and settles back to rest. |
| 53 | Arrow Big Right Dash | `ArrowBigRightDashIcon` | Part Split · Launch & Trail | The left dash trail stretches subtly around (4, 12) while the big right arrow surges rightward along its travel vector and settles. |
| 54 | Arrow Big Up | `ArrowBigUpIcon` | Draw & Trace · Directional Surge | The single closed arrow outline traces along its perimeter while surging upward and settling back to rest. |
| 55 | Arrow Big Up Dash | `ArrowBigUpDashIcon` | Part Split · Launch & Trail | The bottom dash expands horizontally around (12, 20) as a launch anchor while the big arrow surges upward and settles. |
| 56 | Arrow Down | `ArrowDownIcon` | Directional Gesture | Glides down and settles |
| 57 | Arrow Down 01 | `ArrowDown01Icon` | Part Split · Sort & Directional Glide | The left downward arrow glides down and returns while the 0 and 1 digits separate vertically to convey ascending numeric order. |
| 58 | Arrow Down 1-0 | `ArrowDown10Icon` | Part Split | Arrow dips while 1 and 0 spread ±1.6px |
| 59 | Arrow Down AZ | `ArrowDownAZIcon` | Part Split · Sort & Directional Glide | The downward arrow glides vertically while the A and Z letters separate vertically to signal alphabetical sorting. |
| 60 | Arrow Down Left | `ArrowDownLeftIcon` | Directional Gesture | Advances diagonally toward the lower-left corner |
| 61 | Arrow Down Narrow Wide | `ArrowDownNarrowWideIcon` | Part Split · Staggered Bars | The downward arrow glides vertically while the three right-hand bars trace left-to-right in a staggered narrow-to-wide cascade. |
| 62 | Arrow Down Right | `ArrowDownRightIcon` | Directional Gesture | Advances diagonally toward the lower-right corner |
| 63 | Arrow Down Up | `ArrowDownUpIcon` | Part Split · Opposing Travel | The downward arrow glides down as the upward arrow glides up in opposing vertical travel before returning to rest. |
| 64 | Arrow Down ZA | `ArrowDownZAIcon` | Part Split · Sort & Directional Glide | The downward arrow glides vertically while the Z and A letters separate vertically to convey reverse-alphabetical sorting. |
| 65 | Arrow Left | `ArrowLeftIcon` | Directional Gesture | Glides left and settles |
| 66 | Arrow Left Right | `ArrowLeftRightIcon` | Part Split | Opposing horizontal arrows glide in opposite directions |
| 67 | Arrow Right | `ArrowRightIcon` | Directional Gesture | Glides right and settles |
| 68 | Arrow Right Left | `ArrowRightLeftIcon` | Part Split · Opposing Travel | The top arrow glides right as the bottom arrow glides left in opposing horizontal exchange before returning. |
| 69 | Arrow Up | `ArrowUpIcon` | Directional Gesture | Glides up and settles |
| 70 | Arrow Up 01 | `ArrowUp01Icon` | Part Split · Sort & Directional Glide | The upward arrow glides up and settles while the 0 and 1 digits separate vertically. |
| 71 | Arrow Up 10 | `ArrowUp10Icon` | Part Split · Sort & Directional Glide | The upward arrow glides vertically while the 1 and 0 digits separate to signal descending sort order. |
| 72 | Arrow Up AZ | `ArrowUpAZIcon` | Part Split · Sort & Directional Glide | The upward arrow glides up along its stem while the A and Z letters separate vertically. |
| 73 | Arrow Up Down | `ArrowUpDownIcon` | Part Split | Opposing vertical arrows glide in opposite directions |
| 74 | Arrow Up Left | `ArrowUpLeftIcon` | Directional Gesture | Advances diagonally toward the upper-left corner |
| 75 | Arrow Up Right | `ArrowUpRightIcon` | Directional Gesture | Advances diagonally toward the upper-right corner |
| 76 | Arrow Up Wide Narrow | `ArrowUpWideNarrowIcon` | Part Split · Staggered Bars | The upward arrow glides vertically while the three right-hand bars trace left-to-right from bottom narrow to top wide. |
| 77 | Arrow Up ZA | `ArrowUpZAIcon` | Part Split · Sort & Directional Glide | The upward arrow glides vertically while the Z and A letters separate vertically. |
| 78 | Arrows From Axis Dashed Horizontal | `ArrowsFromAxisDashedHorizontalIcon` | Part Split · Opposing Travel | The four horizontal dashed axis segments stay anchored while the top and bottom arrows expand outward vertically. |
| 79 | Arrows From Axis Dashed Vertical | `ArrowsFromAxisDashedVerticalIcon` | Part Split · Opposing Travel | The four vertical dashed axis segments stay anchored while the left and right arrows expand outward horizontally. |
| 80 | Arrows From Axis H | `ArrowsFromAxisHorizontalIcon` | Part Split | Opposed arrows push ±2px from axis |
| 81 | Arrows From Axis Vertical | `ArrowsFromAxisVerticalIcon` | Part Split · Opposing Travel | The central vertical axis stays anchored while the left and right arrows expand outward horizontally. |
| 82 | Arrows To Axis Dashed Horizontal | `ArrowsToAxisDashedHorizontalIcon` | Part Split · Converge | The four dashed center-axis segments stay anchored horizontally while the opposing top and bottom arrows converge inward toward the axis and settle back. |
| 83 | Arrows To Axis Dashed Vertical | `ArrowsToAxisDashedVerticalIcon` | Part Split · Converge | The four vertical dashed axis segments stay anchored along x=12 while the left and right arrows converge inward toward the center line and return. |
| 84 | Arrows To Axis Horizontal | `ArrowsToAxisHorizontalIcon` | Part Split · Converge | The horizontal baseline stays stationary at y=12 while the top and bottom arrows travel inward toward the axis and return. |
| 85 | Arrows To Axis Vertical | `ArrowsToAxisVerticalIcon` | Part Split · Converge | The vertical centerline stays fixed at x=12 while the left and right arrows press inward toward the axis and settle back. |
| 86 | Asterisk | `AsteriskIcon` | Mechanical Axle | The three intersecting spokes turn together through a symmetric 60° mechanical detent around the center axle (12, 12). |
| 87 | Asterism | `AsterismIcon` | Part Split · Hinge / Axle | Three stars turn 60° staggered |
| 88 | Astroid | `AstroidIcon` | Draw & Trace | The four-cusp astroid star traces smoothly along its continuous perimeter back to full closure. |
| 89 | At sign | `AtSignIcon` | Part Split · Hinge / Axle | Outer tail rotates gently around center |
| 90 | Atom | `AtomIcon` | Mechanical Axle | The central nucleus stays anchored at (12, 12) while the two diagonal orbital loops counter-rotate 90° around it. |
| 91 | Audio Lines | `AudioLinesIcon` | Meter / Equalizer | Each of the six equalizer bars scales vertically around its own midpoint with a staggered left-to-right audio wave. |
| 92 | Audio Lines Off | `AudioLinesOffIcon` | Off / Slash | The eight muted bar segments dim gently while the diagonal slash draws cleanly across the waveform. |
| 93 | Audio Waveform | `AudioWaveformIcon` | Draw & Trace | The continuous waveform traces cleanly left-to-right along its full oscillating path without distorting its arc caps. |
| 94 | Avocado | `AvocadoIcon` | Part Split · Center Focus | The outer halved fruit silhouette stays grounded while the round pit settles with a gentle scale pulse at (10, 14). |
| 95 | Award | `AwardIcon` | Part Split | Medallion lifts while ribbons settle |
| 96 | Axe | `AxeIcon` | Mechanical Axle | Chops from handle pivot -18° to +12° |
| 97 | Axis 3 d | `Axis3dIcon` | Part Split · Depth Trace | The L-shaped X/Y axes remain anchored while the three dashed Z-axis depth segments trace outward from the origin. |
| 98 | Azerbaijani Manat | `AzerbaijaniManatIcon` | Draw & Trace | The central vertical stem stays anchored while the currency arch traces smoothly over it. |
| 99 | Baby | `BabyIcon` | Part Split · Expression | The head contour stays grounded while both eyes blink gently around y=12 and the smile perks upward. |
| 100 | Backpack | `BackpackIcon` | Part Split · Handle & Seam | The pack body and front pocket stay grounded while the top carry handle tugs upward from its seam at y=6 and the lower pocket zip traces across. |
| 101 | Bacon | `BaconIcon` | Draw & Trace | The outer wavy bacon silhouette stays stationary while the inner wavy ribbon draws cleanly along its length. |
| 102 | Badge | `BadgeIcon` | Mechanical Axle | The 8-lobed scalloped seal turns smoothly through a symmetric 45° detent around its center (12, 12). |
| 103 | Badge Cent | `BadgeCentIcon` | Part Split · Inner Glyph | The scalloped seal remains anchored while the cent vertical bar and C arc draw sequentially inside. |
| 104 | Badge Exclamation Point | `BadgeExclamationPointIcon` | Part Split · Alert Stem | The scalloped seal remains anchored while the exclamation stem draws downward and the dot pops at (12, 16). |
| 105 | Badge Indian Rupee | `BadgeIndianRupeeIcon` | Part Split · Inner Glyph | The scalloped seal stays anchored while the two top crossbars and sweeping rupee curve trace sequentially inside. |
| 106 | Badge Info | `BadgeInfoIcon` | Part Split · Info Stem | The scalloped seal remains anchored while the info stem draws upward and the top dot settles with a restrained pop at (12, 8). |
| 107 | Badge Question Mark | `BadgeQuestionMarkIcon` | Part Split · Draw & Trace | Outer scalloped seal stays still while the question hook draws with an inquisitive tilt and the dot pops in sequence. |
| 108 | Badge Russian Ruble | `BadgeRussianRubleIcon` | Part Split · Draw & Trace | Outer scalloped seal stays anchored while the ruble loop-and-stem and lower crossbar trace sequentially inside. |
| 109 | Badge Swiss Franc | `BadgeSwissFrancIcon` | Part Split · Draw & Trace | Outer scalloped seal remains stationary while the franc stem, middle bar, and lower crossbar draw in staggered sequence. |
| 110 | Badge Turkish Lira | `BadgeTurkishLiraIcon` | Part Split · Draw & Trace | Outer scalloped seal stays anchored while the lira curve and diagonal crossbar draw sequentially. |
| 111 | Baggage Claim | `BaggageClaimIcon` | Part Split · Transfer Glide | The conveyor rail and rollers stay grounded while the suitcase and handle glide smoothly forward along the belt. |
| 112 | Balcony | `BalconyIcon` | Part Split · Draw & Trace | The balcony terrace, railing, and posts stay grounded while the arched window frame and side balusters draw in sequence. |
| 113 | Balloon | `BalloonIcon` | Mechanical Axle | The balloon and string arc softly around the bottom knot (17, 22) while the inner specular highlight traces along the dome. |
| 114 | Ban | `BanIcon` | Draw & Trace | Diagonal slash draw-on |
| 115 | Banana | `BananaIcon` | Hinge & Frame | The standing banana body stays anchored while the side peel flap hinges open from (4, 13) and traces outward. |
| 116 | Bandage | `BandageIcon` | Part Split · Draw & Trace | Outer bandage casing stays still while the gauze seams draw cleanly and the 4 center pores pulse in sequence. |
| 117 | Bangladeshi Taka | `BangladeshiTakaIcon` | Draw & Trace | The curved taka stem traces from top to tail, followed by the horizontal crossbar drawing left-to-right. |
| 118 | Banknote | `BanknoteIcon` | Part Split · Hinge / Axle | Bill lifts -1.6px tilting -6° |
| 119 | Bar Chart | `BarChart3Icon` | Part Split | Baseline-anchored bars |
| 120 | Barcode | `BarcodeIcon` | Part Split · Signal Wave | All 5 vertical barcode bars pulse vertically from their centers in a staggered left-to-right scanner sweep. |
| 121 | Barrel | `BarrelIcon` | Part Split · Mechanical Axle | Outer barrel profile and horizontal hoops stay anchored while the vertical curved staves glide across to suggest rotation. |
| 122 | Baseball | `BaseballIcon` | Mechanical Axle | The outer sphere circle stays stationary while the inner curved seams and 4 stitches rotate 35° around (12, 12). |
| 123 | Baseline | `BaselineIcon` | Part Split · Draw | Letter lifts -1.8px as baseline draws |
| 124 | Basketball | `BasketballIcon` | Mechanical Axle | The outer sphere circle stays anchored while the cross and side seams rotate 45° around (12, 12). |
| 125 | Bath | `BathIcon` | Hinge & Frame | The tub body and feet stay grounded while the faucet head pivots at (9, 5) and the water rim line draws across. |
| 126 | Battery | `BatteryIcon` | Part Split · Draw & Trace | The battery casing perimeter traces while the positive terminal contact pulses inward around (22, 12). |
| 127 | Battery Charging | `BatteryChargingIcon` | Draw & Trace · Energy Surge | The battery casing and terminal stay grounded while the lightning bolt surges down and pulses subtly around its own center (10, 12). |
| 128 | Battery Exclamation Point | `BatteryExclamationPointIcon` | Part Split · Alert Pulse | The battery shell stays anchored while the exclamation stem draws downward and the dot pulses in place at (10, 16). |
| 129 | Battery Full | `BatteryFullIcon` | Meters & Signals · Staggered Fill | The outer battery rect and terminal remain stationary while the three charge bars rise sequentially left-to-right from their base. |
| 130 | Battery Low | `BatteryLowIcon` | Meters & Signals · Low Pulse | The battery casing and terminal stay grounded while the single charge bar pulses vertically and dims slightly to signal low power. |
| 131 | Battery Medium | `BatteryMediumIcon` | Part Split | Charge bars rise staggered from base |
| 132 | Beach Ball | `BeachBallIcon` | Mechanical Axle · Seam Roll | The outer sphere circle stays stationary while the diagonal beach-ball stripe rotates 45° around the ball axle (12, 12). |
| 133 | Beaker | `BeakerIcon` | Mechanical Axle · Gravity Liquid | The beaker glass tilts -8° on its base (12, 21) while the liquid line counter-rotates +8° around (12, 14) to stay level. |
| 134 | Bean | `BeanIcon` | Draw & Trace · Organic Contour | The outer bean contour traces cleanly into place followed by a staggered draw along the inner hilum crease. |
| 135 | Bean Off | `BeanOffIcon` | Off / Slash · Dim & Strike | The bean silhouette dims softly while the diagonal slash draws cleanly across the icon. |
| 136 | Bed | `BedIcon` | Mechanical Hinge · Plush Settle | The headboard post stays anchored while the mattress, pillow divider, and bed rail compress gently toward the floor (12, 20). |
| 137 | Bed Double | `BedDoubleIcon` | Part Split · Pillow Plump | The lower bed frame and rail remain grounded on the floor while the headboard and double pillows plump smoothly along the y=10 seam. |
| 138 | Bed Single | `BedSingleIcon` | Directional Gesture | Mattress settles +1.6px into frame |
| 139 | Beef | `BeefIcon` | Part Split · Cut & Marrow | The lower steak side stays grounded while the top cut contour traces and the marrow circle pulses around its own center (12.5, 8.5). |
| 140 | Beef Off | `BeefOffIcon` | Off / Slash · Dim & Strike | The steak silhouette dims softly while the diagonal slash draws cleanly across the cut. |
| 141 | Beer | `BeerIcon` | Part Split · Foam & Fizz | The mug and handle remain grounded while the frothy foam cap rises slightly and the two inner flute lines trace with a subtle stagger. |
| 142 | Beer Off | `BeerOffIcon` | Off / Slash · Dim & Strike | The mug and foam silhouette dims gently while the diagonal slash draws cleanly across the glass. |
| 143 | Belarusian Ruble | `BelarusianRubleIcon` | Draw & Trace · Currency Strike | The main ruble stem and loop trace cleanly into place followed by the horizontal currency crossbar striking left-to-right. |
| 144 | Bell | `BellIcon` | Compound Badge | Crown sway, lagging clapper |
| 145 | Bell Electric | `BellElectricIcon` | Mechanical Axle · Hammer Strike | The bell dome and mounting base stay anchored while the striker hammer pivots around (14, 19) to tap the rim and the sound arc pulses. |
| 146 | Bell off | `BellOffIcon` | Part Split · Draw | Slash draws across dimmed bell silhouette |
| 147 | Between Horizontal End | `BetweenHorizontalEndIcon` | Part Split · Slot & Pointer | The upper and lower horizontal blocks part vertically by ±1.4px while the right chevron glides 2.4px left into the insertion gap. |
| 148 | Between Horizontal Start | `BetweenHorizontalStartIcon` | Part Split · Slot & Pointer | The upper and lower horizontal blocks part vertically by ±1.4px while the left chevron glides 2.4px right into the insertion gap. |
| 149 | Between Vertical End | `BetweenVerticalEndIcon` | Part Split · Slot & Pointer | The left and right vertical blocks part horizontally by ±1.4px while the bottom chevron glides 2.4px upward into the insertion gap. |
| 150 | Between Vertical Start | `BetweenVerticalStartIcon` | Part Split · Slot & Pointer | The left and right vertical blocks part horizontally by ±1.4px while the top chevron glides 2.4px downward into the insertion gap. |
| 151 | Biceps Flexed | `BicepsFlexedIcon` | Mechanical Axle | Arm flexes -8° with 1.06 lift |
| 152 | Binary | `BinaryIcon` | Part Split · Signal Wave | The zero capsules pulse cleanly around their individual centers while the two one-digits trace in staggered sequence. |
| 153 | Binoculars | `BinocularsIcon` | Slide & Frame | The dual barrels and cross-bridges remain grounded while both eyepieces extend upward along their optical axis to focus. |
| 154 | Biohazard | `BiohazardIcon` | Mechanical Axle | The central core ring stays anchored while the three-fold trefoil blades rotate a clean 120-degree symmetric detent around the axle. |
| 155 | Bird | `BirdIcon` | Hinge & Frame | Both legs remain planted on the perch while the wing flutters from its shoulder pivot and the beak gives a quick chirp. |
| 156 | Birdhouse | `BirdhouseIcon` | Mechanical Axle | The mounting post remains anchored at the base while the birdhouse cabin sways gently around the post joint. |
| 157 | Bitcoin | `BitcoinIcon` | Draw & Trace | The tilted spine and serifs stay anchored while the upper and lower B-loops trace cleanly in sequence. |
| 158 | Blend | `BlendIcon` | Part Split | Circles converge ±1.8px diagonally |
| 159 | Blender | `BlenderIcon` | Part Split · Signal Wave | The blender pitcher and motor base stay grounded while the liquid wave churns inside and the power dot pulses. |
| 160 | Blinds | `BlindsIcon` | Slide & Frame | The top valance remains fixed while the pull cord extends downward and the four slats lift toward the rail. |
| 161 | Blocks | `BlocksIcon` | Transfer Glide | The three-block base stays anchored while the loose upper-right block slides diagonally into the open corner slot. |
| 162 | Bluetooth | `BluetoothIcon` | Draw & Trace | The continuous Bluetooth rune traces smoothly along its diagonal and vertical stroke path. |
| 163 | Bluetooth Connected | `BluetoothConnectedIcon` | Part Split · Signal Wave | The central Bluetooth rune stays anchored while both side pairing dashes snap inward to lock the connection. |
| 164 | Bluetooth Off | `BluetoothOffIcon` | Off / Slash | The split Bluetooth rune dims quietly in place while the diagonal disable slash draws across. |
| 165 | Bluetooth Searching | `BluetoothSearchingIcon` | Part Split · Signal Wave | The Bluetooth rune stays anchored while the broadcast dot and outer radio arc pulse outward in causal stagger. |
| 166 | Bold | `BoldIcon` | Directional Gesture | Subtle weight expansion |
| 167 | Bolt | `BoltIcon` | Mechanical Axle | Hex nut turns one 60° detent |
| 168 | Bomb | `BombIcon` | Compound Badge | The bomb sphere and fuse cap remain grounded while the fuse spark crackles outward along the diagonal tip. |
| 169 | Bone | `BoneIcon` | Draw & Trace | The closed bone silhouette traces cleanly around its continuous contour and settles at rest. |
| 170 | Bone Fracture | `BoneFractureIcon` | Part Split · Fracture | Both jagged bone halves separate along the fracture line while the four stress ticks trace outward around the break. |
| 171 | Book | `BookIcon` | Draw & Trace | The closed volume silhouette draws cleanly along its spine, cover, and lower page-edge fold. |
| 172 | Book A | `BookAIcon` | Draw & Trace | The book cover remains anchored while the embossed letter A chevron and crossbar draw in calligraphic order. |
| 173 | Book Dashed | `BookDashedIcon` | Draw & Trace | The corner and fold anchors stay fixed while the intermediate dashed segments ripple sequentially around the perimeter. |
| 174 | Book Down | `BookDownIcon` | Transfer Glide | The book cover remains stationary while the downward arrow glides vertically inside the cover. |
| 175 | Book Exclamation Point | `BookExclamationPointIcon` | Compound Badge | The book cover remains grounded while the exclamation stem draws and nudges along its vertical axis and the dot pops in. |
| 176 | Book Open | `BookOpenIcon` | Part Split · Hinge / Axle | Pages fan slightly outward around the spine. |
| 177 | Book Open Text | `BookOpenTextIcon` | Part Split · Staggered Reading Lines | Open book and spine remain still while the four page lines draw in left-to-right reading order. |
| 178 | Book Search | `BookSearchIcon` | Compound Badge · Inspection Sweep | Book body stays anchored while the bottom-right magnifier sweeps in a brief inspection arc around (17, 18). |
| 179 | Book Text | `BookTextIcon` | Part Split · Draw | Text rules draw sequentially |
| 180 | Book Type | `BookTypeIcon` | Draw & Trace · Typeset Glyph | Book frame stays anchored while the cover serif T strokes draw sequentially from crossbar to stem and foot. |
| 181 | Book Up | `BookUpIcon` | Transfer Glide · Upward Vector | Book shell stays grounded while the cover arrow glides upward along its vertical vector and settles back. |
| 182 | Book Up 2 | `BookUp2Icon` | Transfer Glide · Staggered Double Arrow | Book cover and spine stay anchored while the double-chevron arrow rises in a staggered upward cascade. |
| 183 | Bookmark | `BookmarkIcon` | Directional Gesture | Ribbon drops and settles |
| 184 | Bookmark Off | `BookmarkOffIcon` | Part Split · Draw | Ribbon dips 1.4px as slash draws |
| 185 | Bot | `BotIcon` | Part Split · Blink & Antenna Pivot | Bot head and ears stay anchored while both eyes blink vertically and the top antenna tilts around its base (12, 8). |
| 186 | Bot Off | `BotOffIcon` | Part Split · Draw | Head shakes ±6° as slash draws |
| 187 | Bottle Wine | `BottleWineIcon` | Mechanical Axle · Base-Anchored Tilt | Wine bottle and label tilt together in a brief pour motion anchored at the bottle base (12, 22). |
| 188 | Bowl Chopsticks | `BowlChopsticksIcon` | Hinge & Frame | Bowl and food remain grounded while the two chopsticks lift slightly and pinch inward from their upper grip ends. |
| 189 | Bowling | `BowlingIcon` | Mechanical Axle | Bowling ball glides forward with its finger holes rotating around its axle (10, 14), knocking the pin backward on its base (18, 22). |
| 190 | Box | `BoxIcon` | Draw & Trace | Outer isometric box shell stays grounded while the top lid V-crease and center seam draw cleanly into place. |
| 191 | Box Dashed | `BoxDashedIcon` | Compound Badge | Lid lifts -1.6px above dashed base |
| 192 | Boxes | `BoxesIcon` | Part Split · Stack Lift | Bottom two base cubes stay anchored while the top cube lifts cleanly above the stack. |
| 193 | Boxes Linked | `BoxesLinkedIcon` | Draw & Trace | Top-left cube pulses around its own center (6, 6.47), the connecting pipe traces across, and the bottom-right cube acknowledges around (18, 17.47). |
| 194 | Boxing Glove | `BoxingGloveIcon` | Mechanical Axle | Glove pivots from its wrist cuff at (13.5, 22) to deliver one crisp forward-left jab and settle back. |
| 195 | Braces | `BracesIcon` | Part Split | Curly braces expand outward symmetrically. |
| 196 | Braces Sigma | `BracesSigmaIcon` | Part Split · Frame & Trace | Left and right curly braces part gently outward while the inner sigma draws from top to bottom. |
| 197 | Brackets | `BracketsIcon` | Part Split | Square brackets part cleanly outward. |
| 198 | Brain | `BrainIcon` | Draw & Trace | Outer cerebral cortex stays anchored while the central neural stem and synapse fork fire upward with staggered pathLength. |
| 199 | Brain Circuit | `BrainCircuitIcon` | Part Split · Signal Wave | Left brain hemisphere stays anchored while the four circuit traces draw outward and each terminal node pulses around its own center. |
| 200 | Brain Cog | `BrainCogIcon` | Mechanical Axle | Inner cog rotates 45° detent |
| 201 | Brain Off | `BrainOffIcon` | Off / Slash | Brain silhouette stays anchored and dims slightly while the diagonal slash draws cleanly across. |
| 202 | Brick Wall | `BrickWallIcon` | Draw & Trace | Outer wall frame stays grounded while the horizontal mortar courses and brick joints draw in bottom-to-top sequence. |
| 203 | Bridge | `BridgeIcon` | Draw & Trace | Bridge towers and deck remain grounded while the suspension catenary spans across and the two vertical cables tension into place. |
| 204 | Briefcase | `BriefcaseIcon` | Part Split | Handle lifts slightly above grounded case |
| 205 | Briefcase Business | `BriefcaseBusinessIcon` | Part Split · Grip & Settle | Top arch handle lifts cleanly (-2.2px) while the briefcase body, flap, and clasp settle downward (+1.1px) into grip. |
| 206 | Briefcase Conveyor Belt | `BriefcaseConveyorBeltIcon` | Transfer Glide | Conveyor belt and rollers stay anchored while the luggage case glides horizontally along the track. |
| 207 | Briefcase Medical | `BriefcaseMedicalIcon` | Part Split | Handle lifts -2px as cross pulses |
| 208 | Bring To Front | `BringToFrontIcon` | Part Split · Layer Depth | Back layer corners recede subtly in opacity while the foreground center square steps forward around (12, 12). |
| 209 | Broccoli | `BroccoliIcon` | Mechanical Axle | Broccoli sways gently from its stalk base at (5, 20) while its inner floret creases trace cleanly. |
| 210 | Broom | `BroomIcon` | Mechanical Axle | Broom pivots from its upper handle grip at (20, 4) to sweep back and forth across the floor. |
| 211 | Brush | `BrushIcon` | Mechanical Axle | Paintbrush sweeps its bristle tip in a deliberate back-and-forth stroke pivoted at the upper handle grip (19, 5). |
| 212 | Brush Cleaning | `BrushCleaningIcon` | Mechanical Axle | Scrubbing brush translates side-to-side with a slight top-handle tilt around (12, 4) to wipe clean. |
| 213 | Bubbles | `BubblesIcon` | Part Split | Bubbles drift upward staggered |
| 214 | Bug | `BugIcon` | Part Split · Hinge / Axle | Antennae and legs make a restrained twitch. |
| 215 | Bug Off | `BugOffIcon` | Off / Slash | Bug silhouette remains anchored and dims slightly while the diagonal off-slash draws from top-left to bottom-right. |
| 216 | Building | `BuildingIcon` | Part Split · Signal Wave | The building frame stays grounded while the entrance door traces in and the three window floors illuminate sequentially from bottom to top. |
| 217 | Building Complex | `BuildingComplexIcon` | Draw & Trace | The flanking side wings stay grounded while the central tower, arched entry, and upper floor bars draw in from bottom to top. |
| 218 | Bus | `BusIcon` | Directional Gesture | Bus glides forward +2.2px and settles |
| 219 | Bus Front | `BusFrontIcon` | Part Split · Suspension & Lights | The wheels stay planted on the road while the bus chassis lifts gently on its suspension and both headlights blink. |
| 220 | Cable | `CableIcon` | Draw & Trace | Both connector housings stay anchored as their prongs draw out and current traces continuously along the S-shaped cable. |
| 221 | Cake | `CakeIcon` | Part Split · Candle Flicker | The cake base and plate stay grounded while the frosting wave traces across and the three candle flames flicker upward in sequence. |
| 222 | Cake Slice | `CakeSliceIcon` | Part Split · Layer & Settle | The slice wedge stays grounded while the two cream filling lines draw across and the cherry bounces gently onto its notch. |
| 223 | Calculator | `CalculatorIcon` | Part Split · Keypad & Display | The calculator body stays anchored while keypad buttons cascade, the tall enter key presses, and the top display bar draws its result. |
| 224 | Calendar | `CalendarIcon` | Part Split | Rings lift, 3 date dots settle |
| 225 | Calendar 1 | `Calendar1Icon` | Part Split · Rings & Draw | The calendar frame stays grounded while the two top binding rings lift in sequence and the numeral 1 draws into view. |
| 226 | Calendar Check 2 | `CalendarCheck2Icon` | Compound Badge | The calendar frame stays anchored while the top rings lift and the bottom-right checkmark draws cleanly around (19, 19). |
| 227 | Calendar Clock | `CalendarClockIcon` | Mechanical Axle | The calendar frame and clock dial stay anchored while the clock hands sweep forward 45° around the dial axle (17, 17). |
| 228 | Calendar Cog | `CalendarCogIcon` | Mechanical Axle | The calendar frame stays grounded while the isolated corner cog rotates 45° around its true axle at (18, 18). |
| 229 | Calendar Fold | `CalendarFoldIcon` | Part Split · Fold & Rings | The calendar frame stays grounded while the top binding rings lift in sequence and the bottom-right page fold traces and creases around (18, 18). |
| 230 | Calendar Minus 2 | `CalendarMinus2Icon` | Part Split · Rings & Stroke | The calendar frame stays grounded while the top binding rings lift in sequence and the centered minus bar expands briefly around (12, 15). |
| 231 | Calendar Off | `CalendarOffIcon` | Off / Slash | Calendar frame, header, and binding ring dim slightly while the diagonal slash draws cleanly across. |
| 232 | Calendar Plus 2 | `CalendarPlus2Icon` | Compound Badge · Staggered Rings | Calendar body and header stay grounded while the binding rings lift in sequence and the centered plus draws stroke-by-stroke. |
| 233 | Calendar Range | `CalendarRangeIcon` | Part Split · Timeline Range | Calendar frame, header, and rings stay anchored while the range dots pulse and both span bars extend across in sequence. |
| 234 | Calendar Search | `CalendarSearchIcon` | Compound Badge · Inspect | Calendar body stays stationary while the magnifying glass and handle sweep smoothly around the lens center. |
| 235 | Calendar Sync | `CalendarSyncIcon` | Compound Badge · Mechanical Axle | Calendar frame stays anchored while the opposing sync arrows rotate 180° counterclockwise around their own center at (16, 16). |
| 236 | Calendar X 2 | `CalendarX2Icon` | Compound Badge · Draw & Trace | Calendar host stays grounded while the corner X strokes draw sequentially at the bottom-right. |
| 237 | Calendars | `CalendarsIcon` | Part Split | Front and back cards fan ±1.4px |
| 238 | Camcorder | `CamcorderIcon` | Part Split · Focus Aperture | Camcorder body and handle stay grounded while the outer lens ring traces around (8, 10) and the inner aperture contracts to focus. |
| 239 | Camcorder Off | `CamcorderOffIcon` | Off / Slash | Camcorder silhouette dims slightly while the diagonal slash draws cleanly across from top-left to bottom-right. |
| 240 | Camera | `CameraIcon` | Directional Gesture | Lens shutter click |
| 241 | Camera Off | `CameraOffIcon` | Off / Slash | Camera body and broken lens dim slightly while the diagonal slash draws cleanly across the frame. |
| 242 | Can | `CanIcon` | Hinge & Frame | Tin can body, rim, and label stay anchored while the hinged lid swings open around its right contact point at (21, 10.5). |
| 243 | Can Soda | `CanSodaIcon` | Part Split · Draw & Trace | Soda can outline gives a seated press from its base while both interior label bands sweep cleanly across in sequence. |
| 244 | Candy | `CandyIcon` | Hinge & Frame · Opposing Twist | Candy body stays anchored while both wrapper ends twist outward around their pinch joints and the inner stripes trace cleanly. |
| 245 | Candy Cane | `CandyCaneIcon` | Part Split · Staggered Stripes | Candy cane tilts gently from its base while all four stripes draw sequentially up into the hook. |
| 246 | Candy Off | `CandyOffIcon` | Part Split · Draw | Candy twists as slash draws |
| 247 | Cannabis | `CannabisIcon` | Mechanical Axle · Botanical Sway | Stem stays anchored at the base while the leaf crown sways gently around its stalk joint at (12, 18). |
| 248 | Cannabis Off | `CannabisOffIcon` | Off / Slash | Leaf segments dim slightly while the diagonal slash draws cleanly across the icon. |
| 249 | Cap | `CapIcon` | Hinge & Frame · Cap Tip | Cap tips forward from its back strap pivot at (4, 15) while the front panel seam traces along the crown. |
| 250 | Captions | `CaptionsIcon` | Part Split · Staggered Type | Caption frame stays grounded while all four subtitle bars draw in reading order from top-left to bottom-right. |
| 251 | Captions Off | `CaptionsOffIcon` | Off / Slash | Caption box and subtitle bars dim slightly while the diagonal slash draws cleanly across the frame. |
| 252 | Car | `CarIcon` | Transfer Glide · Suspension | Tires roll horizontally along the ground line while the car chassis glides forward with a light suspension lift. |
| 253 | Car Front | `CarFrontIcon` | Directional Gesture | Chassis lifts -1.6px on tires |
| 254 | Car Taxi Front | `CarTaxiFrontIcon` | Part Split · Headlight Flash | Front tires remain planted while the taxi cab settles on its suspension, flashing both headlights and pulsing the roof sign. |
| 255 | Caravan | `CaravanIcon` | Transfer Glide · Suspension | Wheel rolls along the baseline while the towed caravan body glides right with a light axle suspension lift. |
| 256 | Card Sim | `CardSimIcon` | Compound Badge · Chip Contact | Outer SIM card shell stays grounded while the chip contact pad pulses slightly and its inner circuit lines trace sequentially. |
| 257 | Carets From Axis Dashed Horizontal | `CaretsFromAxisDashedHorizontalIcon` | Part Split · Vector Separate | Dashed horizontal axis stays anchored while top and bottom carets separate vertically away from it. |
| 258 | Carets From Axis Dashed Vertical | `CaretsFromAxisDashedVerticalIcon` | Part Split · Vector Separate | Dashed vertical axis stays anchored while left and right carets separate horizontally away from it. |
| 259 | Carets From Axis Horizontal | `CaretsFromAxisHorizontalIcon` | Part Split · Vector Separate | Horizontal axis stays anchored while top and bottom carets separate vertically away from it. |
| 260 | Carets From Axis V | `CaretsFromAxisVerticalIcon` | Part Split | Carets push ±2px outward from axis |
| 261 | Carets To Axis Dashed Horizontal | `CaretsToAxisDashedHorizontalIcon` | Part Split · Vector Converge | Dashed horizontal axis stays anchored while top and bottom carets converge vertically toward it. |
| 262 | Carets To Axis Dashed Vertical | `CaretsToAxisDashedVerticalIcon` | Part Split · Vector Converge | Dashed vertical axis stays anchored while left and right carets converge horizontally toward it. |
| 263 | Carets To Axis Horizontal | `CaretsToAxisHorizontalIcon` | Part Split · Vector Converge | Horizontal axis stays anchored while top and bottom carets converge vertically toward it. |
| 264 | Carets To Axis Vertical | `CaretsToAxisVerticalIcon` | Part Split · Vector Converge | Vertical axis stays anchored while left and right carets converge horizontally toward it. |
| 265 | Carrot | `CarrotIcon` | Hinge & Frame | Carrot root body stays anchored while the leafy tuft sways around its crown stem at (15, 9) and the inner crease traces. |
| 266 | Carton | `CartonIcon` | Mechanical Axle | Carton tips from its bottom-left corner at (6, 21) in a gentle pour gesture while the front fold line traces cleanly. |
| 267 | Carton Off | `CartonOffIcon` | Off / Slash | Stationary carton body dims gently while the diagonal off-slash draws across from top-left to bottom-right. |
| 268 | Case Lower | `CaseLowerIcon` | Part Split | Glyphs hop -1.6px staggered |
| 269 | Case Sensitive | `CaseSensitiveIcon` | Draw & Trace | Uppercase A lifts gently on its baseline at (6.5, 16) while lowercase a bowl and stem trace sequentially. |
| 270 | Case Upper | `CaseUpperIcon` | Draw & Trace | Uppercase A stays grounded while its crossbar and uppercase B draw cleanly with staggered timing. |
| 271 | Cassette Tape | `CassetteTapeIcon` | Mechanical Axle | Cassette housing and bridge stay anchored while both tape reels wind around their axles and the tape strip feeds across. |
| 272 | Cast | `CastIcon` | Part Split · Signal Wave | Display frame stays anchored while the broadcast dot pulses and both signal arcs radiate sequentially from (2, 20). |
| 273 | Castle | `CastleIcon` | Part Split · Draw & Reveal | Fortress walls and towers remain grounded while the arched gate draws open from its base and the central crenellations lift. |
| 274 | Cat | `CatIcon` | Part Split · Blink & Tilt | Cat tilts its head slightly around its chin at (12, 21) while both eyes blink vertically and the nose twitches. |
| 275 | Cctv | `CctvIcon` | Mechanical Axle | Wall bracket stays anchored while the camera head pans smoothly around its swivel joint at (9, 15) and the indicator LED blinks. |
| 276 | CCTV Off | `CctvOffIcon` | Part Split · Draw | Camera pans -10° as slash draws |
| 277 | Certificate | `CertificateIcon` | Compound Badge | Certificate frame stays anchored while the text lines trace, the seal pulses around (19, 13), and the ribbon tails sway from (19, 15.5). |
| 278 | Chart Area | `ChartAreaIcon` | Part Split · Chart Rise | Chart axis stays anchored while the area silhouette rises cleanly from its baseline at y=17. |
| 279 | Chart Bar | `ChartBarIcon` | Part Split · Chart Grow | Chart axis stays anchored while all three horizontal bars grow rightward from x=7 with staggered timing. |
| 280 | Chart Bar Big | `ChartBarBigIcon` | Part Split · Chart Grow | Chart axis stays anchored while both wide horizontal bars expand rightward from x=7 with staggered timing. |
| 281 | Chart Bar Decreasing | `ChartBarDecreasingIcon` | Part Split · Chart Grow | Chart axis stays anchored while the decreasing bars expand rightward from x=7 top-to-bottom. |
| 282 | Chart Bar Increasing | `ChartBarIncreasingIcon` | Part Split · Chart Grow | Chart axis stays anchored while the increasing bars expand rightward from x=7 top-to-bottom. |
| 283 | Chart Bar Stacked | `ChartBarStackedIcon` | Part Split · Chart Grow | Chart axis stays anchored while stacked bars expand rightward from x=7 and their segment dividers draw in. |
| 284 | Chart Candlestick | `ChartCandlestickIcon` | Part Split · Market Tick | Chart axis stays anchored while left and right candlesticks shift vertically in counter-phase like live price ticks. |
| 285 | Chart Column Big | `ChartColumnBigIcon` | Part Split · Chart Baseline | L-frame axes remain anchored while the two column bars rise sequentially from the y=17 baseline. |
| 286 | Chart Column Decreasing | `ChartColumnDecreasingIcon` | Part Split · Chart Baseline | L-frame axes remain static while all three decreasing bars rise left-to-right from the y=17 baseline. |
| 287 | Chart Column Increasing | `ChartColumnIncreasingIcon` | Part Split · Chart Baseline | L-frame axes remain static while all three increasing bars rise left-to-right from the y=17 baseline. |
| 288 | Chart Column Stacked | `ChartColumnStackedIcon` | Part Split · Chart Baseline | L-frame axes stay anchored while each stacked column and its inner segment divider rise together from y=17. |
| 289 | Chart Gantt | `ChartGanttIcon` | Draw & Trace | L-frame axes remain anchored while the three horizontal Gantt task bars draw sequentially from top to bottom. |
| 290 | Chart Network | `ChartNetworkIcon` | Part Split · Draw | Edges draw as nodes pop staggered |
| 291 | Chart No Axes Column | `ChartNoAxesColumnIcon` | Part Split · Chart Baseline | Each vertical column rises sequentially from the shared y=21 floor baseline with left-to-right stagger. |
| 292 | Chart No Axes Column Decreasing | `ChartNoAxesColumnDecreasingIcon` | Part Split · Chart Baseline | Three decreasing columns rise sequentially from the shared y=21 baseline left-to-right. |
| 293 | Chart No Axes Column Increasing | `ChartNoAxesColumnIncreasingIcon` | Part Split · Chart Baseline | Three increasing columns rise sequentially from the shared y=21 baseline left-to-right. |
| 294 | Chart No Axes Combined | `ChartNoAxesCombinedIcon` | Part Split · Chart Baseline | Five columns rise sequentially from the y=21 baseline while the overlaid trend path draws left-to-right. |
| 295 | Chart No Axes Gantt | `ChartNoAxesGanttIcon` | Draw & Trace | The three horizontal timeline bars draw left-to-right in a staggered top-to-bottom cascade. |
| 296 | Chart Quadrant | `ChartQuadrantIcon` | Part Split · Scatter & Grid | Outer L-axes stay anchored while the quadrant crosshairs draw across and each data dot pulses sequentially around its own center. |
| 297 | Chart Scatter | `ChartScatterIcon` | Part Split · Scatter & Grid | L-frame axes remain anchored while the five scatter dots pulse sequentially left-to-right around their individual centers. |
| 298 | Chart Spline | `ChartSplineIcon` | Draw & Trace | L-frame axes remain anchored while the smooth spline curve draws left-to-right via pathLength. |
| 299 | Check | `CheckIcon` | Draw & Trace | Stroke draws left-to-right |
| 300 | Cheese | `CheeseIcon` | Part Split · Base & Detail | The cheese wedge settles softly onto its y=21 base while the central melted eye pulses around its own center. |
| 301 | Chef Hat | `ChefHatIcon` | Hinge & Frame | The toque tips cleanly from its headband pivot while the two vertical crown pleats trace upward in sequence. |
| 302 | Cherry | `CherryIcon` | Mechanical Axle | The paired cherries and stems sway smoothly from the top (12, 2) stem junction while the leaf counter-tilts lightly. |
| 303 | Chess Bishop | `ChessBishopIcon` | Hinge & Frame | The pedestal base stays anchored while the bishop mitre leans diagonally from its collar and its cleft stroke traces cleanly. |
| 304 | Chess King | `ChessKingIcon` | Mechanical Axle | Crown lifts -2px tilting -6° |
| 305 | Chess Knight | `ChessKnightIcon` | Hinge & Frame | The pedestal base stays anchored while the knight head rears from the collar pivot and both mane crests flick cleanly. |
| 306 | Chess Pawn | `ChessPawnIcon` | Hinge & Frame | The pedestal base stays anchored while the pawn column steps forward from y=18 and its crown sphere pulses gently. |
| 307 | Chess Queen | `ChessQueenIcon` | Part Split · Crown Pearls | The queen pedestal and crown walls remain anchored while the three crown pearls pulse in left-to-right sequence. |
| 308 | Chess Rook | `ChessRookIcon` | Part Split · Base & Turret | The pedestal base stays anchored while the tower fortifies downward at y=18 and both battlement merlons trace in. |
| 309 | Chevron Down | `ChevronDownIcon` | Directional Gesture | Smooth downward press |
| 310 | Chevron First | `ChevronFirstIcon` | Transfer Glide | The left stop bar holds the boundary with a subtle latch response while the chevron glides left into it and resets. |
| 311 | Chevron Last | `ChevronLastIcon` | Transfer Glide | The right stop bar holds the boundary with a subtle latch response while the chevron glides right into it and resets. |
| 312 | Chevron Left | `ChevronLeftIcon` | Directional Gesture | Nudges left smoothly on the horizontal axis |
| 313 | Chevron Right | `ChevronRightIcon` | Directional Gesture | Nudges right smoothly on the horizontal axis |
| 314 | Chevron Up | `ChevronUpIcon` | Directional Gesture | Nudges upward smoothly on the vertical axis |
| 315 | Chevrons Down | `ChevronsDownIcon` | Part Split | Stacked chevrons cascade downward with short stagger |
| 316 | Chevrons Down Up | `ChevronsDownUpIcon` | Part Split · Opposing Converge | Top chevron glides down +2px while bottom chevron glides up -2px symmetrically toward center. |
| 317 | Chevrons Down Up | `ChevronsDownUpOffsetIcon` | Part Split | Chevrons converge ±2px vertically |
| 318 | Chevrons From Axis Dashed Horizontal | `ChevronsFromAxisDashedHorizontalIcon` | Part Split · Axis Expand | Dashed horizontal axis stays anchored while top and bottom chevrons expand ±2.2px away from center. |
| 319 | Chevrons From Axis Dashed Vertical | `ChevronsFromAxisDashedVerticalIcon` | Part Split · Axis Expand | Dashed vertical axis stays anchored while left and right chevrons expand ±2.2px outward. |
| 320 | Chevrons From Axis Horizontal | `ChevronsFromAxisHorizontalIcon` | Part Split · Axis Expand | Solid horizontal axis stays anchored while top and bottom chevrons push ±2.2px outward. |
| 321 | Chevrons From Axis Vertical | `ChevronsFromAxisVerticalIcon` | Part Split · Axis Expand | Solid vertical axis stays anchored while left and right chevrons push ±2.2px horizontally outward. |
| 322 | Chevrons Left | `ChevronsLeftIcon` | Part Split | Stacked chevrons cascade left with short stagger |
| 323 | Chevrons Left Right | `ChevronsLeftRightIcon` | Part Split · Opposing Expand | Left and right chevrons glide symmetrically outward ±2.2px along the horizontal axis. |
| 324 | Chevrons Left Right Ellipsis | `ChevronsLeftRightEllipsisIcon` | Part Split · Signal Wave | Outer brackets open ±1.6px horizontally while the three ellipsis dots ripple sequentially left-to-right. |
| 325 | Chevrons Right | `ChevronsRightIcon` | Part Split | Stacked chevrons cascade right with short stagger |
| 326 | Chevrons Right Left | `ChevronsRightLeftIcon` | Part Split · Opposing Converge | Left and right chevrons glide inward ±2.2px toward center before settling back to rest. |
| 327 | Chevrons Right Left | `ChevronsRightLeftOffsetIcon` | Part Split | Chevrons converge ±2px horizontally |
| 328 | Chevrons To Axis Dashed Horizontal | `ChevronsToAxisDashedHorizontalIcon` | Part Split · Axis Converge | Dashed horizontal axis stays anchored while top and bottom chevrons converge ±2.2px toward it. |
| 329 | Chevrons To Axis Dashed Vertical | `ChevronsToAxisDashedVerticalIcon` | Part Split · Axis Converge | Dashed vertical axis stays anchored while left and right chevrons converge ±2.2px inward. |
| 330 | Chevrons To Axis Horizontal | `ChevronsToAxisHorizontalIcon` | Part Split · Axis Converge | Solid horizontal axis stays anchored while top and bottom chevrons converge ±2.2px toward it. |
| 331 | Chevrons To Axis Vertical | `ChevronsToAxisVerticalIcon` | Part Split · Axis Converge | Solid vertical axis stays anchored while left and right chevrons converge ±2.2px inward. |
| 332 | Chevrons Up | `ChevronsUpIcon` | Part Split | Stacked chevrons cascade upward with short stagger |
| 333 | Chevrons Up Down | `ChevronsUpDownIcon` | Part Split · Opposing Expand | Top chevron glides up -2px while bottom chevron glides down +2px symmetrically outward. |
| 334 | Chocolate Bar | `ChocolateBarIcon` | Part Split · Sleeve & Occlusion | Lower sleeve stays grounded as the chocolate bar tucks behind the clipped foil cuff while the cuff cushions slightly. |
| 335 | Church | `ChurchIcon` | Draw & Trace | Steeple and side walls remain grounded while the cross beams and arched door trace cleanly in sequence. |
| 336 | Cigarette | `CigaretteIcon` | Part Split · Draw | Smoke wisps rise and draw |
| 337 | Cigarette Off | `CigaretteOffIcon` | Off / Slash | Cigarette body and smoke dim slightly to 0.78 opacity while the diagonal slash draws across. |
| 338 | Cinema | `CinemaIcon` | Part Split · Screen & Play | Cinema screen and audience seats stay anchored while the centered play triangle nudges forward and pulses. |
| 339 | Circle | `CircleIcon` | Draw & Trace | Single-stroke circle traces smoothly around its full perimeter. |
| 340 | Circle Alert | `CircleAlertIcon` | Compound Badge | Stem drop and dot settle |
| 341 | Circle Bounce | `CircleBounceIcon` | Part Split · Bounce Arc | The parabolic trajectory traces out along its arc while the ball lifts, drops with subtle squash, and settles back at rest. |
| 342 | Circle Dashed | `CircleDashedIcon` | Mechanical Axle | The 8-segment dashed ring rotates one clean 45-degree detent around its center axle (12, 12). |
| 343 | Circle Divide | `CircleDivideIcon` | Part Split · Division Pulse | The outer ring stays anchored while the division bar draws across the center and the two dots separate slightly outward. |
| 344 | Circle Ellipsis | `CircleEllipsisIcon` | Part Split · Staggered Wave | The outer ring stays anchored while the three ellipsis dots ripple sequentially from left to right. |
| 345 | Circle Equal | `CircleEqualIcon` | Part Split · Draw & Trace | The outer ring stays stationary while the top and bottom equals bars draw left-to-right in sequence. |
| 346 | Circle Gauge | `CircleGaugeIcon` | Mechanical Axle | The outer gauge dial and center hub stay anchored while the needle sweeps counter-clockwise and settles around its axle (12, 12). |
| 347 | Circle Letter A | `CircleLetterAIcon` | Draw & Trace | The outer circle remains anchored while the letter A arch and horizontal crossbar trace sequentially inside. |
| 348 | Circle Letter B | `CircleLetterBIcon` | Draw & Trace | The outer circle remains anchored while the continuous letter B stroke traces smoothly inside. |
| 349 | Circle Letter C | `CircleLetterCIcon` | Part Split · Draw | Ring pulses, C stroke draws |
| 350 | Circle Letter D | `CircleLetterDIcon` | Draw & Trace | The outer circle remains anchored while the continuous letter D stroke traces smoothly inside. |
| 351 | Circle Letter E | `CircleLetterEIcon` | Part Split · Sequential Stroke | Outer circle stays anchored while the E spine and arms trace in and the middle bar draws out from x=9. |
| 352 | Circle Letter F | `CircleLetterFIcon` | Part Split · Sequential Stroke | Outer circle stays anchored as the F stem rises into the top arm and the crossbar draws out right. |
| 353 | Circle Letter G | `CircleLetterGIcon` | Draw & Trace | Outer circle stays anchored while the continuous G spur and bowl trace smoothly to completion. |
| 354 | Circle Letter H | `CircleLetterHIcon` | Part Split · Sequential Stroke | Outer circle stays anchored while the two vertical H pillars trace upward and the crossbar bridges them. |
| 355 | Circle Letter I | `CircleLetterIIcon` | Draw & Trace | Outer circle stays anchored while the vertical I stem draws cleanly upward from base to cap. |
| 356 | Circle Letter J | `CircleLetterJIcon` | Part Split · Draw | Ring pulses, J stroke draws |
| 357 | Circle Letter K | `CircleLetterKIcon` | Part Split · Sequential Stroke | Outer circle stays anchored as the K stem, upper diagonal, and lower leg draw in sequence. |
| 358 | Circle Letter L | `CircleLetterLIcon` | Draw & Trace | Outer circle stays anchored while the L stroke traces down the stem and across the base. |
| 359 | Circle Letter M | `CircleLetterMIcon` | Draw & Trace | Outer circle stays anchored as the M traces continuously across both peaks. |
| 360 | Circle Letter N | `CircleLetterNIcon` | Draw & Trace | Outer circle stays anchored while the N traces up, diagonally down, and up the right stem. |
| 361 | Circle Letter O | `CircleLetterOIcon` | Concentric Pulse | Outer circle stays anchored while the inner O ring pulses concentrically outward and settles. |
| 362 | Circle Letter P | `CircleLetterPIcon` | Draw & Trace | Outer circle stays anchored as the P bowl loops into the vertical stem. |
| 363 | Circle Letter P Off | `CircleLetterPOffIcon` | Off / Slash | The split circle and P glyph dim slightly as the diagonal slash draws across the icon. |
| 364 | Circle Letter Q | `CircleLetterQIcon` | Part Split | Inner O scales, tail extends |
| 365 | Circle Letter R | `CircleLetterRIcon` | Part Split · Sequential Stroke | Outer circle stays anchored while the R loop and stem trace in, followed by the diagonal leg kick. |
| 366 | Circle Letter S | `CircleLetterSIcon` | Draw & Trace | Outer circle stays anchored as the serpentine S stroke flows from top to bottom. |
| 367 | Circle Letter T | `CircleLetterTIcon` | Part Split · Sequential Stroke | Outer circle stays anchored while the T stem rises to meet the staggered top crossbar. |
| 368 | Circle Letter U | `CircleLetterUIcon` | Draw & Trace | Outer circle stays anchored while the U arc sweeps cleanly around its base curve. |
| 369 | Circle Letter V | `CircleLetterVIcon` | Draw & Trace | Outer circle stays anchored as the V stroke descends to its vertex and rises right. |
| 370 | Circle Letter W | `CircleLetterWIcon` | Draw & Trace | Outer circle stays anchored while the W traces smoothly across both lower troughs. |
| 371 | Circle Letter Y | `CircleLetterYIcon` | Part Split · Draw | Ring pulses, Y stroke draws |
| 372 | Circle Letter Z | `CircleLetterZIcon` | Draw & Trace | Outer circle stays anchored as the Z traces top bar, diagonal sweep, and base. |
| 373 | Circle List | `CircleListIcon` | Part Split · Staggered Rows | Outer circle stays anchored as the three bullet dots pulse and list lines draw top-to-bottom. |
| 374 | Circle Off | `CircleOffIcon` | Off / Slash | The split circle arcs dim slightly while the diagonal slash draws cleanly across from top-left. |
| 375 | Circle Pile | `CirclePileIcon` | Part Split | Pyramid dots ripple upward |
| 376 | Circle Power | `CirclePowerIcon` | Part Split · Actuation | Outer bezel stays grounded while the vertical power pin presses inward and the inner power arc pulses cleanly. |
| 377 | Circle Slash | `CircleSlashIcon` | Off / Slash | Outer circle dims softly in place while the diagonal slash draws crisply across the center. |
| 378 | Circle Slash 2 | `CircleSlash2Icon` | Off / Slash | Outer circle softens in place while the full diagonal slash draws smoothly corner-to-corner. |
| 379 | Circle Small | `CircleSmallIcon` | Draw & Trace | Single small ring traces cleanly around its center with a subtle rotational sweep. |
| 380 | Circle Small Off | `CircleSmallOffIcon` | Part Split · Draw | Ring tightens, slash draws |
| 381 | Circle Speed Lines | `CircleSpeedLinesIcon` | Transfer Glide | The orb surges rightward along its travel axis while the three trailing speed lines streak backward in staggered cadence. |
| 382 | Circles Small | `CirclesSmallIcon` | Part Split | Overlapping rings drift apart |
| 383 | Circuit Board | `CircuitBoardIcon` | Draw & Trace | Board housing stays stationary while the two copper traces route sequentially and their solder pads pulse at each node. |
| 384 | Citrus | `CitrusIcon` | Part Split · Radial Trace | Outer citrus rind stays grounded while the inner pith arc and three radial segment dividers trace outward from the slice hub. |
| 385 | Clapperboard | `ClapperboardIcon` | Hinge & Frame | Slate body stays stationary while the top clapper arm pivots on its real hinge at (3, 11), lifts slightly, claps shut, and returns. |
| 386 | Clef Alto | `ClefAltoIcon` | Draw & Trace | Both vertical stave bars remain anchored while the ornate double-loop clef curve draws smoothly from top to bottom. |
| 387 | Clef Bass | `ClefBassIcon` | Part Split · Draw & Beat | Anchor dot stays grounded as the bass clef hook traces smoothly and the two staff dots beat in staggered sequence. |
| 388 | Clef Treble | `ClefTrebleIcon` | Draw & Trace | Single calligraphic treble clef stroke draws cleanly from its bottom tail through the upper loop into the spiral. |
| 389 | Clipboard | `ClipboardIcon` | Directional Gesture | Top clip lifts off the grounded board. |
| 390 | Clipboard Clock | `ClipboardClockIcon` | Compound Badge · Axle | Clipboard frame and clock bezel stay anchored while the clock hands sweep smoothly 60° around their own center at (17, 17). |
| 391 | Clipboard List | `ClipboardListIcon` | Part Split · List Trace | Clipboard frame and top clip stay grounded while the two checklist bullets and lines draw in staggered top-to-bottom sequence. |
| 392 | Clipboard Pen | `ClipboardPenIcon` | Compound Badge · Nib Pivot | Clipboard frame stays anchored while the corner pen pivots around its nib at (12, 22) in a crisp writing stroke. |
| 393 | Clipboard Type | `ClipboardTypeIcon` | Draw & Trace | Clipboard stays grounded while the T stem, top serif bar, and base serif draw sequentially in place. |
| 394 | Clock | `ClockIcon` | Mechanical Axle | Hands sweep 60° |
| 395 | Clock 1 | `Clock1Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 1 o'clock hour hand ticks 15° around (12, 12). |
| 396 | Clock 10 | `Clock10Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 10 o'clock hour hand ticks 15° around (12, 12). |
| 397 | Clock 11 | `Clock11Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 11 o'clock hour hand ticks 15° around (12, 12). |
| 398 | Clock 12 | `Clock12Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the aligned 12 o'clock hands tick 30° clockwise around (12, 12). |
| 399 | Clock 2 | `Clock2Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 2 o'clock hour hand ticks 15° around (12, 12). |
| 400 | Clock 3 | `Clock3Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 3 o'clock hour hand ticks 15° around (12, 12). |
| 401 | Clock 4 | `Clock4Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 4 o'clock hour hand ticks 15° around (12, 12). |
| 402 | Clock 5 | `Clock5Icon` | Mechanical Axle | Hands advance 30-degree detent |
| 403 | Clock 6 | `Clock6Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 6 o'clock hour hand ticks 15° around (12, 12). |
| 404 | Clock 7 | `Clock7Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 7 o'clock hour hand ticks 15° around (12, 12). |
| 405 | Clock 8 | `Clock8Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 8 o'clock hour hand ticks 15° around (12, 12). |
| 406 | Clock 9 | `Clock9Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 9 o'clock hour hand ticks 15° around (12, 12). |
| 407 | Clock Exclamation Point | `ClockExclamationPointIcon` | Compound Badge · Alert | Dial arc stays anchored while hands tick around (12, 12), the exclamation stem draws and drops along its axis, and the dot pulses at (20, 21). |
| 408 | Clock Fading | `ClockFadingIcon` | Mechanical Axle · Staggered Fade | Main dial arc stays anchored while hands tick clockwise around (12, 12) and the four trailing arc dashes pulse sequentially. |
| 409 | Close | `XIcon` | Mechanical Axle | Calm 90° detent turn |
| 410 | Closed Caption | `ClosedCaptionIcon` | Draw & Trace | Outer screen frame stays grounded while the two C glyphs draw sequentially left-to-right like live captions. |
| 411 | Cloud | `CloudIcon` | Directional Gesture | Soft horizontal drift |
| 412 | Cloud Backup | `CloudBackupIcon` | Mechanical Axle | Backup loop turns 90 degrees |
| 413 | Cloud Cog | `CloudCogIcon` | Mechanical Axle · Cog | Cloud silhouette stays anchored while the embedded cog and all eight teeth rotate 45° around their true axle (12, 17). |
| 414 | Cloud Drizzle | `CloudDrizzleIcon` | Part Split · Precipitation | The cloud stays stationary while three staggered columns of drizzle drops fall gently below it. |
| 415 | Cloud Exclamation Point | `CloudExclamationPointIcon` | Alert Accent | The cloud remains grounded while the exclamation stem draws and lifts along its axis and the dot pulses. |
| 416 | Cloud Fog | `CloudFogIcon` | Part Split · Drift | The cloud outline stays anchored while the upper and lower fog bands drift gently in opposing horizontal directions. |
| 417 | Cloud Hail | `CloudHailIcon` | Part Split · Precipitation | The cloud stays still while three staggered columns of hail streaks and pellets drop crisply. |
| 418 | Cloud Off | `CloudOffIcon` | Off / Slash | The split cloud outline dims gently in place while the diagonal slash draws cleanly across. |
| 419 | Cloud Sync | `CloudSyncIcon` | Mechanical Axle | Sync arrows turn 90 degrees |
| 420 | Cloudy | `CloudyIcon` | Part Split · Parallax | The foreground cloud stays anchored while the upper background cloud drifts horizontally across the sky. |
| 421 | Clover | `CloverIcon` | Rooted Sway | The clover sways gently from its stem root at (2, 22) while the inner cross-vein draws across the leaves. |
| 422 | Club | `ClubIcon` | Mechanical Axle | The stem remains planted at the base while the trefoil crown tilts cleanly around its stem junction. |
| 423 | Code | `CodeIcon` | Part Split | Angle brackets gently breathe apart. |
| 424 | Code XML | `Code2Icon` | Part Split · Hinge / Axle | Brackets part while slash tilts slightly. |
| 425 | Coffee | `CoffeeIcon` | Part Split · Steam Rise | The mug and handle stay grounded while the three steam wisps rise in a staggered wave. |
| 426 | Cog | `CogIcon` | Mechanical Axle | The center axle hub stays stationary while the outer rim and twelve spokes turn one crisp 60° detent around (12, 12). |
| 427 | Coins | `CoinsIcon` | Directional Gesture | Upper coin lifts gently off stack |
| 428 | Columns 2 | `Columns2Icon` | Directional Gesture | Center vertical split slides left to resize columns |
| 429 | Columns 3 | `Columns3Icon` | Draw & Trace | The outer rounded frame remains anchored while the two column dividers draw sequentially top to bottom. |
| 430 | Columns 3 Cog | `Columns3CogIcon` | Compound Badge | The column frame and dividers remain stationary while the isolated corner cog rotates 45° around its own center (18, 18). |
| 431 | Columns 4 | `Columns4Icon` | Draw & Trace | The outer rounded frame holds still while the three vertical column dividers draw sequentially left to right. |
| 432 | Combine | `CombineIcon` | Part Split · Merge | The corner blocks stay anchored while the stacked right sheets tuck leftward and the curved arrow nudges toward the target block. |
| 433 | Command | `CommandIcon` | Directional Gesture | Quiet keycap press compression around center. |
| 434 | Compass | `CompassIcon` | Mechanical Axle | Needle seeks north |
| 435 | Component | `ComponentIcon` | Part Split · Modular Expand | Each of the four diamond modules separates radially outward along its cardinal axis with a subtle clockwise stagger. |
| 436 | Computer | `ComputerIcon` | Part Split · Wake & Signal | The monitor and desktop chassis stay grounded while the power LED winks, the drive slot draws, and the screen cursor glides right. |
| 437 | Cone | `ConeIcon` | Mechanical Axle | Base-anchored cone tilt |
| 438 | Construction | `ConstructionIcon` | Part Split · Hazard Sweep | Barricade frame and support posts stay grounded while the three diagonal hazard stripes sweep across sequentially. |
| 439 | Contact | `ContactIcon` | Part Split | Rings lift as inner avatar nods |
| 440 | Contact Round | `ContactRoundIcon` | Part Split · Card Portrait | Card frame and binder tabs remain anchored while the portrait shoulders draw on and the head settles into focus. |
| 441 | Container | `ContainerIcon` | Part Split · Structural Ribs | Outer isometric container shell and main seams stay grounded while the side-wall corrugation ribs draw upward sequentially. |
| 442 | Contrast | `ContrastIcon` | Mechanical Dial | Outer dial ring stays stationary while the inner contrast hemisphere flips 180° around center. |
| 443 | Cookie | `CookieIcon` | Part Split · Scatter Crumbs | Cookie body and interior chips recoil slightly from a bite while the three loose crumbs scatter outward. |
| 444 | Cooking Pot | `CookingPotIcon` | Hinge & Frame | Pot body and rim stay grounded while the angled lid and handle rock from the left hinge as steam lifts it. |
| 445 | Copy | `CopyIcon` | Part Split | Sheets separate on diagonal |
| 446 | Copy Slash | `CopySlashIcon` | Part Split · Sheet & Badge | Back sheet separates up-left while the front sheet settles down-right and the diagonal slash draws across. |
| 447 | Copyleft | `CopyleftIcon` | Mechanical Dial | Outer ring stays stationary while the reversed C glyph rotates -24° detent around center. |
| 448 | Corner Down Left | `CornerDownLeftIcon` | Transfer Glide | Curved stem traces along the corner turn while the arrowhead glides left along the return vector. |
| 449 | Corner Down Right | `CornerDownRightIcon` | Directional Gesture | Stem holds while the arrowhead extends right |
| 450 | Corner Left Down | `CornerLeftDownIcon` | Transfer Glide | Curved stem traces around the left turn while the arrowhead dips downward. |
| 451 | Corner Left Up | `CornerLeftUpIcon` | Compound Badge | Path draws, head lifts up |
| 452 | Corner Right Down | `CornerRightDownIcon` | Transfer Glide | Curved stem traces around the right turn while the arrowhead dips downward. |
| 453 | Corner Right Up | `CornerRightUpIcon` | Transfer Glide | Curved stem traces upward around the turn while the arrowhead lifts upward. |
| 454 | Corner Up Left | `CornerUpLeftIcon` | Directional Gesture | Stem holds while the arrowhead extends left |
| 455 | Corner Up Right | `CornerUpRightIcon` | Transfer Glide | Curved stem traces upward and right while the arrowhead glides right along the exit vector. |
| 456 | CPU | `CpuIcon` | Directional Gesture | Inner die pulses quietly inside anchored pins. |
| 457 | Cpu Ai | `CpuAiIcon` | Part Split · Circuit Trace | Chip package stays anchored while opposing pin banks pulse and the inner AI strokes draw sequentially. |
| 458 | Creative Commons | `CreativeCommonsIcon` | Draw & Trace | Outer seal stays stationary while both inner C glyphs draw and settle sequentially around their own centers. |
| 459 | Croissant | `CroissantIcon` | Part Split · Flaky Curl | Center pastry puff stays anchored while both flanking horn wings curl subtly outward from their fold seams. |
| 460 | Crop | `CropIcon` | Part Split | Brackets close inward |
| 461 | Cross | `CrossIcon` | Draw & Trace | Single-stroke cross outline traces smoothly along its perimeter and settles cleanly at full stroke. |
| 462 | Crosshair | `CrosshairIcon` | Part Split · Reticle Lock | Outer reticle ring stays anchored while the four cardinal crosshair ticks pinch inward toward center and settle. |
| 463 | Crown | `CrownIcon` | Directional Gesture | Crown lifts above anchored base line |
| 464 | Cuboid | `CuboidIcon` | Draw & Trace | Outer cuboid shell stays anchored while the interior Y-crease and vertical spine trace sequentially with pathLength. |
| 465 | Cup Soda | `CupSodaIcon` | Mechanical Axle | Cup body and lid stay grounded while the straw tilts from its lid entry pivot(12, 8) and the liquid wave gently bobs. |
| 466 | Cupcake | `CupcakeIcon` | Compound Badge | Frosting and cherry lift |
| 467 | Currency | `CurrencyIcon` | Part Split · Radial Prongs | Center coin ring stays anchored while the four corner currency prongs flare outward along their 45° diagonals and settle. |
| 468 | Cylinder | `CylinderIcon` | Mechanical Axle | Cylinder walls remain grounded while the top elliptical cap tilts in perspective around its center axis y=5 without detaching from the side seams. |
| 469 | Dam | `DamIcon` | Part Split · Signal Wave | Dam wall and reservoir gauge lines stay anchored while the upper and lower outflow waves surge sequentially. |
| 470 | Database | `DatabaseIcon` | Part Split | Platter rings settle sequentially along cylinder. |
| 471 | Database Backup | `DatabaseBackupIcon` | Compound Badge | Database cylinder stays anchored while the bottom-right backup arc and arrowhead trace smoothly around the badge center (17, 16.5). |
| 472 | Database Cog | `DatabaseCogIcon` | Directional Gesture | Cog rotates 45-degree detent |
| 473 | Database Search | `DatabaseSearchIcon` | Compound Badge | Database cylinder stays anchored while the corner magnifier makes a smooth inspection sweep around its own center (19, 19). |
| 474 | Delete | `DeleteIcon` | Part Split · Draw & Nudge | Backspace keycap outline stays anchored while the inner X strokes draw sequentially and nudge leftward. |
| 475 | Dessert | `DessertIcon` | Part Split · Topper Drop | Bowl stays grounded while the cherry hops and settles onto the frosting dome, which cushions slightly on landing. |
| 476 | Diagram Flow Horizontal | `DiagramFlowHorizontalIcon` | Draw & Trace | Source node stays anchored while both horizontal branch connectors trace outward and the two target nodes pulse in sequence. |
| 477 | Diagram Flow Vertical | `DiagramFlowVerticalIcon` | Draw & Trace | Top source node stays anchored while both vertical branch connectors trace downward and the bottom target nodes pulse in sequence. |
| 478 | Diagram Sankey | `DiagramSankeyIcon` | Draw & Trace | Top Sankey trunk stays anchored while the middle and bottom flow ribbons trace sequentially with pathLength. |
| 479 | Diameter | `DiameterIcon` | Draw & Trace | Outer circle arcs stay anchored while the diagonal diameter chord traces between the two pulsing endpoint nodes. |
| 480 | Diamond | `DiamondIcon` | Draw & Trace | Diamond outline traces cleanly around all four beveled facets with pathLength. |
| 481 | Dice 1 | `Dice1Icon` | Part Split · Pip Pulse | The outer die frame stays grounded while the center pip pulses cleanly in place around (12, 12). |
| 482 | Dice 2 | `Dice2Icon` | Part Split · Pip Sequence | The outer die frame stays static while the two diagonal pips stagger-pop around their own centers. |
| 483 | Dice 3 | `Dice3Icon` | Part Split · Pip Sequence | The outer die shell stays anchored while all three diagonal pips cascade in sequence from upper-right to lower-left. |
| 484 | Dice 4 | `Dice4Icon` | Part Split · Pip Sequence | The die body remains still while the four corner pips pop in a clockwise stagger around their centers. |
| 485 | Dice 5 | `Dice5Icon` | Part Split · Pip Sequence | The die frame stays grounded while the four corner pips cascade clockwise and the center pip lands last. |
| 486 | Dice 6 | `Dice6Icon` | Mechanical Axle | Die tilts 18-degree detent |
| 487 | Dices | `DicesIcon` | Part Split · Tumble & Pips | The foreground die frame stays grounded as its two pips pop, while the back tilted die rocks outward around its own center. |
| 488 | Diff | `DiffIcon` | Draw & Trace | The lower minus baseline stays grounded while the vertical and horizontal plus strokes draw in sequentially. |
| 489 | Disc | `DiscIcon` | Draw & Trace · Hub Pulse | The outer disc rim sweeps around the hub via pathLength while the center spindle pulses cleanly. |
| 490 | Disc 2 | `Disc2Icon` | Draw & Trace · Hub Pulse | The outer disc stays anchored while the inner track ring traces around the pulsing center spindle. |
| 491 | Disc 3 | `Disc3Icon` | Mechanical Axle | The outer disc and spindle stay stationary while the two inner reflection arcs rotate one 120° detent around (12, 12). |
| 492 | Disc Album | `DiscAlbumIcon` | Draw & Trace · Hub Pulse | The album sleeve stays grounded while the recessed disc ring traces around the pulsing center spindle. |
| 493 | Display Port | `DisplayPortIcon` | Draw & Trace · Part Split | The chamfered DisplayPort housing stays anchored while the internal contact tongue traces and extends cleanly. |
| 494 | Divide | `DivideIcon` | Part Split | Dots part, bar compresses |
| 495 | Dna | `DnaIcon` | Draw & Trace · Rung Sequence | The helical backbone curves stay stationary while the base-pair rungs sequence from bottom-left to top-right. |
| 496 | Dna Off | `DnaOffIcon` | Off / Slash | The interrupted DNA fragments dim slightly while the diagonal slash draws across cleanly. |
| 497 | Dock | `DockIcon` | Part Split · Dock Slide | The window frame and top bar stay stationary while the bottom dock pill slides up and widens slightly. |
| 498 | Dog | `DogIcon` | Part Split · Character | The lower snout stays anchored while the floppy ears tilt playfully, the eyes blink vertically, and the nose twitches. |
| 499 | Doghouse | `DoghouseIcon` | Architectural Reveal | The roof, walls, and upper crest stay grounded while the centered arched doorway draws in smoothly. |
| 500 | Dollar sign | `DollarSignIcon` | Draw & Trace | S-curve draws around fixed vertical bar |
| 501 | Dome | `DomeIcon` | Architectural Reveal | The plinth and columns stay grounded while the cupola arch and doorway trace in and the top spire settles. |
| 502 | Donut | `DonutIcon` | Mechanical Axle | The center hole stays anchored while the bitten icing ring turns gently around (12, 12) and settles. |
| 503 | Door Closed | `DoorClosedIcon` | Directional Gesture | Door hinges slightly open |
| 504 | Door Closed Cog | `DoorClosedCogIcon` | Compound Badge | The closed door, threshold, and knob stay stationary while the corner cog rotates 45° around its own axle (18, 18). |
| 505 | Door Closed Locked | `DoorClosedLockedIcon` | Compound Badge · Latch | The closed door stays grounded while the corner padlock shackle lifts and latches shut onto its body. |
| 506 | Door Open | `DoorOpenIcon` | Directional Gesture | Door leaf swings inward around its hinge edge |
| 507 | Door Stairwell | `DoorStairwellIcon` | Architectural Reveal | The doorway frame and floor baseline stay anchored while the three interior stair steps draw upward in sequence. |
| 508 | Dot | `DotIcon` | Beacon Pulse | The center indicator dot performs one calm beacon pulse around (12, 12). |
| 509 | Download | `DownloadIcon` | Transfer / Mask | Arrow enters tray, resets from top |
| 510 | Drama | `DramaIcon` | Part Split · Hinge / Axle | Masks sway in opposition |
| 511 | Drill | `DrillIcon` | Part Split · Mechanical Thrust | The drill housing and handle stay grounded while the chuck spins and the drill bit thrusts forward along the x-axis. |
| 512 | Drone | `DroneIcon` | Mechanical Axle · Counter-Rotating Rotors | The fuselage and diagonal arms stay anchored while each of the four rotor guards counter-rotates ±120° around its own motor hub. |
| 513 | Droplet | `DropletIcon` | Draw & Trace | The continuous droplet contour traces cleanly around its silhouette via pathLength without bouncing the icon. |
| 514 | Droplet Off | `DropletOffIcon` | Off / Slash | The broken droplet halves dim softly to 0.78 opacity while the diagonal slash draws cleanly across. |
| 515 | Droplets | `DropletsIcon` | Part Split · Staggered Drip | The large droplet swells slightly from its base anchor while the smaller left droplet drips +2.2px downward and settles. |
| 516 | Drum | `DrumIcon` | Mechanical Axle · Alternate Strike | The drum shell and tension rods remain grounded while both sticks pivot from their outer grips to strike the flexing drumhead alternately. |
| 517 | Drumstick | `DrumstickIcon` | Hinge & Frame · Knuckle Pivot | The drumstick swings decisively around its held bone-knuckle grip at (6, 18) and settles smoothly. |
| 518 | Duck | `DuckIcon` | Mechanical Axle | Duck bobs forward on water |
| 519 | Dumbbell | `DumbbellIcon` | Part Split · Dual Weight Flex | The center bar remains anchored while both weight-plate stacks flex outward from their respective bar junctions with slight stagger. |
| 520 | Ear | `EarIcon` | Part Split · Acoustic Canal Trace | The outer ear contour stays stationary while the inner ear canal traces and pulses gently to receive sound. |
| 521 | Ear Off | `EarOffIcon` | Off / Slash | The ear contour fragments dim softly to 0.78 opacity while the diagonal slash draws cleanly across. |
| 522 | Earbuds | `EarbudsIcon` | Part Split · Stereo Stagger | The left and right earbuds lift and counter-tilt symmetrically around their own centers with a crisp stereo stagger. |
| 523 | Earbuds Off | `EarbudsOffIcon` | Off / Slash | The separated earbud fragments dim softly to 0.78 opacity while the diagonal slash draws cleanly across. |
| 524 | Earth | `EarthIcon` | Mechanical Axle · Globe Rotation | The outer globe circle stays anchored while the clipped landmass contours turn 24° around the globe center and settle. |
| 525 | Eclipse | `EclipseIcon` | Mechanical Axle | Shadow arc turns 20 degrees |
| 526 | Egg | `EggIcon` | Draw & Trace | The single closed egg outline traces smoothly around its shell via pathLength without bouncing the whole icon. |
| 527 | Egg Crack | `EggCrackIcon` | Part Split · Crack Draw | The outer egg shell stays grounded while the jagged fracture line draws downward from the crown. |
| 528 | Egg Fried | `EggFriedIcon` | Part Split · Yolk Pulse | The irregular egg white remains stationary while the center yolk jiggles gently around its own center. |
| 529 | Egg Off | `EggOffIcon` | Off / Slash | The egg shell fragments dim softly to 0.78 opacity while the diagonal slash draws cleanly across. |
| 530 | Eject | `EjectIcon` | Transfer Glide · Upward Eject | The bottom tray bar stays grounded while the upper eject triangle lifts -2.6px upward and settles back. |
| 531 | Elevator | `ElevatorIcon` | Part Split · Up/Down Call Arrows | The elevator shaft, doors, and floor stay anchored while the up and down call chevrons travel ±2px in opposite staggered directions. |
| 532 | Ellipse | `EllipseIcon` | Mechanical Axle | Oval tilts 18 degrees |
| 533 | Emirati Dirham | `EmiratiDirhamIcon` | Part Split · Staggered Currency Bars | The D-shaped glyph stays grounded while the two horizontal currency bars draw left-to-right with causal stagger. |
| 534 | Engine | `EngineIcon` | Part Split · Dual Piston Stroke | The main engine block stays grounded while the top valve cap and left flywheel cap stroke inward in alternating piston cycles. |
| 535 | Equal | `EqualIcon` | Draw & Trace · Staggered Strokes | The upper and lower parallel strokes draw smoothly left-to-right with crisp causal stagger. |
| 536 | Equal Approximately | `EqualApproximatelyIcon` | Draw & Trace · Staggered Waves | Both tilde waves trace smoothly left-to-right via pathLength with subtle causal stagger. |
| 537 | Equal Approximately Not | `EqualApproximatelyNotIcon` | Off / Slash | Both wavy equality strokes dim softly while the diagonal slash draws cleanly across. |
| 538 | Equal Not | `EqualNotIcon` | Off / Slash | Both horizontal bars dim softly while the diagonal negation slash draws cleanly across. |
| 539 | Eraser | `EraserIcon` | Directional Gesture | Horizontal wipe stroke |
| 540 | Ethernet Port | `EthernetPortIcon` | Part Split · Pin Cascade | Port housing remains anchored while the four upper contact pins seat downward in left-to-right stagger. |
| 541 | Euro | `EuroIcon` | Part Split | Dual bars slide right |
| 542 | Ev Charger | `EvChargerIcon` | Part Split · Energy & Cable | Station cabinet stays grounded while the charging cable flexes slightly and the lightning bolt charges. |
| 543 | Exclamation Mark | `ExclamationMarkIcon` | Draw & Trace · Alert Pulse | The exclamation stem draws and lifts along its vertical axis while the base dot pulses crisply. |
| 544 | Expand | `ExpandIcon` | Part Split | All four corner handles expand outward from center |
| 545 | Eye | `EyeIcon` | Part Split | Lid and iris blink together |
| 546 | Eye Closed | `EyeClosedIcon` | Part Split · Eyelid Flutter | Closed eyelid arc squeezes gently downward while the four eyelashes flutter outward in sequence. |
| 547 | Eye Dashed | `EyeDashedIcon` | Part Split · Eye Blink | Dashed eyelid contour and central iris compress vertically together for one calm blink. |
| 548 | Eye off | `EyeOffIcon` | Part Split · Draw | Eye compresses as slash draws across |
| 549 | Face Angry | `FaceAngryIcon` | Part Split · Facial Expression | Head outline stays anchored while both brows furrow inward and the frown tightens. |
| 550 | Face Expressionless | `FaceExpressionlessIcon` | Part Split · Facial Expression | Head outline stays anchored while both flat eyes glance sideways and the mouth tightens. |
| 551 | Face Grinning | `FaceGrinningIcon` | Part Split | Eyes blink, grin expands |
| 552 | Face Neutral | `FaceNeutralIcon` | Part Split · Facial Expression | Head circle stays anchored while both eyes perform one calm blink and the neutral mouth settles. |
| 553 | Face Slightly Frowning | `FaceSlightlyFrowningIcon` | Part Split · Facial Expression | Head circle remains grounded while both eyes droop and the slight frown dips downward. |
| 554 | Factory | `FactoryIcon` | Part Split · Assembly Pulse | Sawtooth factory structure remains grounded while the three floor windows sequence left-to-right. |
| 555 | Fan | `FanIcon` | Mechanical Axle | Center axle point stays anchored while the four curved blades turn one crisp 90° mechanical detent. |
| 556 | Faucet | `FaucetIcon` | Mechanical Axle | Spout pipe and valve stem remain anchored while the top crossbar handle turns -14° on its hub. |
| 557 | Feather | `FeatherIcon` | Hinge & Frame · Nib Pivot | Quill pivots from its lower-left writing nib contact point with a subtle writing sweep across the baseline. |
| 558 | Fence | `FenceIcon` | Part Split · Draw | Rails draw across anchored posts |
| 559 | Ferris Wheel | `FerrisWheelIcon` | Mechanical Axle | A-frame stand, outer rim, and center hub stay grounded while the five radial spokes rotate 60° to the next spoke detent. |
| 560 | File | `FileIcon` | Directional Gesture | Folded corner flexes gently from its crease. |
| 561 | File Axis 3d | `FileAxis3dIcon` | Draw & Trace | Document sheet and corner fold stay stationary while the 2D axes and 3D depth diagonal draw outward in sequence. |
| 562 | File Clock | `FileClockIcon` | Mechanical Axle | Document frame and clock bezel stay anchored while the clock hands sweep forward around the dial center (7, 17). |
| 563 | File Cog | `FileCogIcon` | Mechanical Axle | File outline and folded corner stay anchored while the corner cog rotates one 45° detent around its axle at (7, 18). |
| 564 | File Diff | `FileDiffIcon` | Part Split · Symbol Action | File frame stays anchored while the plus symbol turns a crisp 90° detent around (12, 10) and the minus bar draws cleanly. |
| 565 | File Digit | `FileDigitIcon` | Part Split · Staggered Digits | Document frame stays anchored while the 0 and 1 digits step in a staggered vertical counter cadence. |
| 566 | File Down | `FileDownIcon` | Transfer / Mask | Arrow descends within the clipped page bounds. |
| 567 | File Exclamation Point | `FileExclamationPointIcon` | Part Split · Alert Accent | File frame stays anchored while the exclamation stem draws upward and the dot pulses in sequence. |
| 568 | File Input | `FileInputIcon` | Transfer Glide | File frame stays anchored while the input arrow glides rightward into the document and returns. |
| 569 | File Output | `FileOutputIcon` | Transfer Glide | File frame stays anchored while the output arrow glides leftward out of the document and returns. |
| 570 | File Pen | `FilePenIcon` | Compound Badge | File frame stays anchored while the pen pivots at its nib (4.5, 21.5) in a smooth writing stroke. |
| 571 | File Question Mark | `FileQuestionMarkIcon` | Draw & Trace | File frame stays anchored while the question mark curve draws upward and its dot pulses in sequence. |
| 572 | File Search | `FileSearchIcon` | Directional Gesture | Magnifier sweeps smoothly across the document. |
| 573 | File Sliders | `FileSlidersIcon` | Rail & Slider | File frame and slider rails stay anchored while the top and bottom thumbs glide along their tracks in opposite directions. |
| 574 | File Spreadsheet | `FileSpreadsheetIcon` | Part Split · Draw | Staggered row cell draw |
| 575 | File Stack | `FileStackIcon` | Layer Cascade | Anchors the back sheet while the middle and top dog-eared sheets fan smoothly up-right in sequence. |
| 576 | File Symlink | `FileSymlinkIcon` | Transfer Glide | Keeps the document frame and fold anchored while the symlink arrowhead glides forward along the link vector. |
| 577 | File Text | `FileTextIcon` | Compound Badge | Text lines draw top-to-bottom with causal stagger. |
| 578 | File Type | `FileTypeIcon` | Draw & Trace | Keeps the page and dog-ear anchored while the inner T glyph strokes draw sequentially from cap to serif. |
| 579 | File Up | `FileUpIcon` | Transfer / Mask | Arrow lifts within the clipped page bounds. |
| 580 | Files | `FilesIcon` | Part Split | Stacked sheets separate gently in opposite directions. |
| 581 | Film | `FilmIcon` | Transfer / Mask | Sprocket dividers advance inside clipped frame. |
| 582 | Filter | `FilterIcon` | Directional Gesture | Funnel settle and narrow |
| 583 | Fingerprint | `FingerprintIcon` | Part Split · Draw | Ridges draw outward with subtle stagger |
| 584 | Fire Extinguisher | `FireExtinguisherIcon` | Mechanical Trigger & Hose | Grounds the cylinder and bracket while the trigger lever squeezes down from its valve pivot and the hose surges. |
| 585 | Fish | `FishIcon` | Mechanical Axle & Glide | Glides the fish forward along its nose axis while the tail fin swishes around its real body joint at (7, 12). |
| 586 | Fish Off | `FishOffIcon` | Off / Slash | Dims the split fish silhouette slightly while drawing the diagonal slash across the frame. |
| 587 | Fish Symbol | `FishSymbolIcon` | Draw & Trace | Traces the continuous fish ribbon stroke smoothly while nudging slightly forward along its nose direction. |
| 588 | Fishing Hook | `FishingHookIcon` | Mechanical Axle | Hook swings from eyelet pivot |
| 589 | Fishing Rod | `FishingRodIcon` | Mechanical Axle & Bob | Pivots the rod and line cleanly from the handle grip at (4, 11) while the float bobs along the vertical drop. |
| 590 | Flag | `FlagIcon` | Mechanical Axle | Pennant catches a calm tilt from its anchored pole |
| 591 | Flag Off | `FlagOffIcon` | Off / Slash | Dims the flagpole and fabric slightly while drawing the diagonal slash cleanly across. |
| 592 | Flame | `FlameIcon` | Directional Gesture | Living flicker from base |
| 593 | Flame Kindling | `FlameKindlingIcon` | Part Split · Base Pivot | Keeps both crossed kindling logs grounded while the flame flickers and stretches upward from its base at (12, 15). |
| 594 | Flashlight | `FlashlightIcon` | Slide & Switch | Anchors the flashlight body while the thumb switch slides upward toward the lens and the bezel ring illuminates. |
| 595 | Flashlight Off | `FlashlightOffIcon` | Off / Slash | Dims the flashlight body softly while drawing the diagonal slash cleanly across. |
| 596 | Flask Conical | `FlaskConicalIcon` | Part Split · Hinge / Axle | Flask tilts, liquid stays level |
| 597 | Flask Conical Off | `FlaskConicalOffIcon` | Off / Slash | Dims the conical flask and liquid level while the diagonal slash draws cleanly across. |
| 598 | Flask Round | `FlaskRoundIcon` | Mechanical Axle & Slosh | Tilts the flask neck and rim around the circular bulb center at (12, 15) while the liquid diameter counter-sloshes inside. |
| 599 | Flower | `FlowerIcon` | Mechanical Axle | Keeps the center pistil grounded at (12, 12) while the petal crown and radial creases turn cleanly by a 45° detent. |
| 600 | Flower 2 | `Flower2Icon` | Mechanical Axle & Bloom | Anchors the stem statically while the top petals turn 45° around the bloom center at (12, 8) and leaves open from the base. |
| 601 | Focus | `FocusIcon` | Part Split | Corner brackets tighten inward around center. |
| 602 | Folder | `FolderIcon` | Part Split | Opens cleanly to FolderOpen |
| 603 | Folder Clock | `FolderClockIcon` | Compound Badge · Mechanical Axle | The folder shell stays anchored while the corner clock hands turn 45° around the dial axle (17, 17) as the clock face pulses lightly. |
| 604 | Folder Closed | `FolderClosedIcon` | Hinge & Frame · Flap Latch | The folder silhouette stays grounded while the horizontal closure seam lifts slightly and latches shut along the side rails. |
| 605 | Folder Cog | `FolderCogIcon` | Compound Badge · Mechanical Axle | The folder shell stays stationary while the isolated corner gear turns one crisp 45° detent around its real axle (18, 18). |
| 606 | Folder Down | `FolderDownIcon` | Transfer Glide · Downward | The folder shell stays grounded while the download arrow glides downward into the folder and returns cleanly to rest. |
| 607 | Folder Git 2 | `FolderGit2Icon` | Draw & Trace · Branch Nodes | The folder shell stays anchored while the git branch path traces cleanly and the two commit nodes pulse in causal sequence. |
| 608 | Folder Input | `FolderInputIcon` | Transfer Glide · Inward | The folder shell remains stationary while the input arrow glides rightward into the open folder mouth and settles back. |
| 609 | Folder Kanban | `FolderKanbanIcon` | Meter & Bars · Top Rail Cascade | The folder shell stays grounded while the three kanban column bars grow downward from their y=10 rail in a left-to-right stagger. |
| 610 | Folder Network | `FolderNetworkIcon` | Part Split · Draw | Folder lifts, bus lines draw |
| 611 | Folder Output | `FolderOutputIcon` | Transfer Glide · Outward | The folder shell stays anchored while the output arrow glides leftward out of the folder and returns smoothly to rest. |
| 612 | Folder Pen | `FolderPenIcon` | Compound Badge · Nib Pivot | The folder shell stays stationary while the isolated corner pen tilts and writes with a natural nib pivot around (2.5, 19.5). |
| 613 | Folder Root | `FolderRootIcon` | Meter & Bars · Root Stem Growth | The folder shell stays grounded while the root stem grows upward from the baseline (12, 20) and the root node pulses into place. |
| 614 | Folder Search | `FolderSearchIcon` | Compound Badge · Inspection Sweep | The folder shell remains stationary while the isolated corner magnifier sweeps smoothly across the folder corner around (17, 17). |
| 615 | Folder Search 2 | `FolderSearch2Icon` | Directional Gesture | Lens sweeps inside folder |
| 616 | Folder Symlink | `FolderSymlinkIcon` | Transfer Glide · Link Vector | The folder shell and link stem stay anchored while the symlink arrowhead nudges rightward along its link vector. |
| 617 | Folder Sync | `FolderSyncIcon` | Compound Badge · Mechanical Axle | The folder shell stays grounded while the pair of corner sync arrows rotates 180° around its exact geometric center (17, 16). |
| 618 | Folder Up | `FolderUpIcon` | Transfer Glide · Clipped Upload | The folder stays stationary while the upload arrow rises past the top rim inside a clip boundary and re-enters cleanly from below. |
| 619 | Folders | `FoldersIcon` | Part Split | Front and back folders separate diagonally |
| 620 | Football | `FootballIcon` | Mechanical Axle · 72° Panel Detent | The outer sphere stays anchored while the pentagon seam network rotates cleanly by one 72° facet around center. |
| 621 | Football Helmet | `FootballHelmetIcon` | Hinge & Frame · Facemask Pivot | The helmet shell and ear hole stay grounded while the facemask cage hinges upward -12° around its temple mount. |
| 622 | Footprints | `FootprintsIcon` | Part Split · Alternating Stride | The left and right footprints lift -2.4px in alternating cadence to evoke a natural walking stride. |
| 623 | Forklift | `ForkliftIcon` | Slide & Rail · Mast Fork Lift | The cab, chassis, wheels, and mast stay grounded while the lifting fork glides smoothly -5.5px up the vertical mast. |
| 624 | Form | `FormIcon` | Draw & Trace · Staggered Form Fields | Each label draws left-to-right followed by a subtle left-anchored pulse on its corresponding input field. |
| 625 | Forward | `ForwardIcon` | Directional Gesture | Arrow glides right and settles back |
| 626 | Frame | `FrameIcon` | Part Split · Framing Guides | All four intersecting crop guides cinch 1.2px inward toward the center to tighten the framing boundary. |
| 627 | Fuel | `FuelIcon` | Part Split · Hinge / Axle | Nozzle hose lifts slightly while gauge line shifts down |
| 628 | Fullscreen | `FullscreenIcon` | Part Split · Radial Corner Expand | The inner viewport stays anchored while all four corner brackets push 1.6px radially outward along their diagonals. |
| 629 | Galaxy | `GalaxyIcon` | Mechanical Axle · Galactic Spin | The galactic core stays centered while both spiral arms orbit 45° around (12, 12) and outer stars gently twinkle. |
| 630 | Gallery Horizontal | `GalleryHorizontalIcon` | Slide & Rail · Carousel Card | Both outer rail dividers stay anchored while the center gallery card glides +2.2px along the horizontal track. |
| 631 | Gallery Horizontal End | `GalleryHorizontalEndIcon` | Part Split · Staggered Deck | The rear card edge stays anchored while the middle card edge and front frame fan forward in staggered depth. |
| 632 | Gallery Thumbnails | `GalleryThumbnailsIcon` | Part Split · Staggered Thumbnails | The main preview frame stays grounded while the four thumbnail ticks lift sequentially left-to-right. |
| 633 | Gallery Vertical | `GalleryVerticalIcon` | Part Split | Center frame expands as top and bottom bars part |
| 634 | Gallery Vertical End | `GalleryVerticalEndIcon` | Part Split · Staggered Stack | The front frame stays grounded while the middle and rear stacked tabs fan upward -1.1px and -2.2px. |
| 635 | Gamepad | `GamepadIcon` | Part Split · Controls & Buttons | The controller body stays anchored while the D-pad rocks gently around (8, 12) and the two action buttons pulse in sequence. |
| 636 | Gamepad 2 | `Gamepad2Icon` | Part Split · Controls & Buttons | The contoured controller shell stays anchored while the D-pad rocks around (8, 11) and the face buttons pulse in stagger. |
| 637 | Gamepad Directional | `GamepadDirectionalIcon` | Part Split · Cardinal Press Wave | All four directional pads pulse radially outward by 1.4px in clockwise sequence from top to left. |
| 638 | Gap Horizontal | `GapHorizontalIcon` | Slide & Rail · Gap Expand | The central dashed divider stays anchored while the left and right layout blocks separate ±1.8px outward. |
| 639 | Gap Vertical | `GapVerticalIcon` | Slide & Rail · Gap Expand | The horizontal dashed center line stays anchored while the top and bottom layout blocks separate ±1.8px vertically. |
| 640 | Gauge | `GaugeIcon` | Mechanical Axle | Needle clockwise sweep |
| 641 | Gavel | `GavelIcon` | Mechanical Axle · Handle Pivot Strike | The gavel winds back -16° and strikes +8° around its bottom-left handle grip (4.5, 19.5) before settling to rest. |
| 642 | Gem | `GemIcon` | Part Split · Draw | Gem lifts slightly with crisp facet emphasis |
| 643 | Georgian Lari | `GeorgianLariIcon` | Draw & Trace | Anchors the horizontal base bar while the Lari arch traces smoothly and the twin top bars draw down in sequence. |
| 644 | Germ | `GermIcon` | Part Split · Organic Motility | Keeps the cell membrane and organelles stationary while the nucleus pulses at its center and the outer cilia extend in two alternating waves. |
| 645 | Germ Off | `GermOffIcon` | Off / Slash | Anchors and gently dims the germ silhouette while the diagonal off-slash draws cleanly from top-left to bottom-right. |
| 646 | Ghost | `GhostIcon` | Part Split · Float & Blink | Levitates the ghost shroud along a gentle arc while both eyes perform an independent vertical blink. |
| 647 | Gift | `GiftIcon` | Mechanical Axle | Lid and bow lift cleanly off base |
| 648 | Git Compare | `GitCompareIcon` | Part Split · Draw | Branches nudge apart as commit nodes enlarge slightly |
| 649 | Git Fork | `GitForkIcon` | Part Split · Branch Diverge | Anchors the source node while the fork bridge traces outward and both target branch nodes pulse sequentially around their own centers. |
| 650 | Git Pull Request Closed | `GitPullRequestClosedIcon` | Compound Badge | Keeps the PR trunk, stem, and nodes stationary while the top-right closed X draws sequentially around its own center. |
| 651 | Git Pull Request Create | `GitPullRequestCreateIcon` | Compound Badge | Keeps the PR trunk, node, and branch arc anchored while the bottom-right plus badge rotates a crisp 90-degree detent around its own center. |
| 652 | Git Pull Request Draft | `GitPullRequestDraftIcon` | Part Split · Signal Wave | Anchors the main trunk and nodes while the two dashed draft segments pulse upward along the pending PR track in sequence. |
| 653 | Glasses | `GlassesIcon` | Hinge & Frame | Anchors the lenses and nose bridge while both temple arms hinge inward around their real frame joints. |
| 654 | Globe | `GlobeIcon` | Directional Gesture | Meridian rotates smoothly |
| 655 | Globe Ban | `GlobeBanIcon` | Compound Badge | Keeps the globe anchored while the top-right ban circle pulses at its own center and the slash draws across. |
| 656 | Globe Clock | `GlobeClockIcon` | Mechanical Axle | Keeps the globe and clock dial stationary while only the clock hands sweep smoothly around the dial center. |
| 657 | Globe Off | `GlobeOffIcon` | Off / Slash | Anchors and gently dims the globe fragments while the diagonal off-slash draws cleanly from top-left to bottom-right. |
| 658 | Goal | `GoalIcon` | Part Split · Target & Flag | Anchors the outer target ring while the inner bullseye pulses and the planted goal flag sways around its pin. |
| 659 | Golf Ball | `GolfBallIcon` | Mechanical Axle | Outer sphere remains stationary while the five surface dimples spin -28° around center (12, 12) and settle. |
| 660 | Gpu | `GpuIcon` | Mechanical Axle | GPU shroud, bracket, and PCIe connector stay anchored while both cooling fans sweep 120° around their hubs in staggered sequence. |
| 661 | Graduation Cap | `GraduationCapIcon` | Compound Badge | Mortarboard lifts and tilts while tassel swings |
| 662 | Grape | `GrapeIcon` | Mechanical Axle | Vine stem stays anchored at top-right while the eight-berry cluster sways smoothly from its stem junction at (16.5, 7.5). |
| 663 | Graph Hub | `GraphHubIcon` | Part Split · Signal Wave | Top hub node pulses subtly around (12, 7) while the three distribution branches draw downward in sequence to the anchored leaf nodes. |
| 664 | Graph Path | `GraphPathIcon` | Draw & Trace | Waypoint nodes remain grounded while the three connecting edges trace sequentially along the path and the destination node pulses on arrival. |
| 665 | Grid 2x 2 | `Grid2x2Icon` | Draw & Trace | Outer square frame remains static while the vertical and horizontal interior dividers draw cleanly across. |
| 666 | Grid 3x 2 | `Grid3x2Icon` | Draw & Trace | Outer frame stays anchored while the two column dividers and horizontal row divider draw cleanly in sequence. |
| 667 | Grid 3x 3 Off | `Grid3x3OffIcon` | Off / Slash | 3x3 grid fragments stay stationary and dim to 0.72 opacity while the diagonal slash draws cleanly across the icon. |
| 668 | Grid 3x3 | `Grid3x3Icon` | Part Split | Inner gridlines spread evenly while staying flush |
| 669 | Grid Lines | `GridLinesIcon` | Draw & Trace | Horizontal and vertical grid guidelines draw across the canvas in staggered horizontal-then-vertical sequence. |
| 670 | Grid Lines Horizontal | `GridLinesHorizontalIcon` | Draw & Trace | Both horizontal grid lines draw left-to-right with slight causal stagger. |
| 671 | Grid Lines Vertical | `GridLinesVerticalIcon` | Draw & Trace | Both vertical grid lines draw top-to-bottom with slight causal stagger. |
| 672 | Grip | `GripIcon` | Part Split · Signal Wave | All nine grip dots pulse in place around their individual centers in a diagonal tactile wave from top-left to bottom-right. |
| 673 | Grip Horizontal | `GripHorizontalIcon` | Directional Gesture | Top and bottom dot rows part with staggered travel |
| 674 | Grip Vertical | `GripVerticalIcon` | Part Split | Opposing column shear |
| 675 | Groceries | `GroceriesIcon` | Hinge & Frame | Paper grocery bag stays grounded while the baguette and produce tilt slightly outward from the bag rim and the front crease settles. |
| 676 | Group | `GroupIcon` | Hinge & Frame | Four corner selection brackets snap inward toward center while the two overlapping blocks pull slightly closer together. |
| 677 | Guitar | `GuitarIcon` | Mechanical Axle | Guitar tilts -8° from its lower bout at (7, 17) while the bridge stroke vibrates in a quick perpendicular strum. |
| 678 | Guitar Electric | `GuitarElectricIcon` | Mechanical Axle | Electric guitar tilts -10° from its lower bout at (7, 17) while the pickup bridge vibrates in a crisp strum. |
| 679 | Ham | `HamIcon` | Hinge & Frame | Ham roast rocks gently on its base around (8, 16) while the cut-face ellipse and marrow stroke draw cleanly. |
| 680 | Hamburger | `HamburgerIcon` | Hinge & Frame | Bottom bun stays grounded while the patty and melted cheese lift 1.1px and the top bun rises 2.2px. |
| 681 | Hammer | `HammerIcon` | Mechanical Axle | Handle swing pivot |
| 682 | Hammer Ball Peen | `HammerBallPeenIcon` | Mechanical Axle | Hammer pivots back cleanly from its handle end |
| 683 | Hand | `HandIcon` | Mechanical Axle | Open hand waves smoothly from its wrist pivot at (13, 21) and settles cleanly back upright. |
| 684 | Hand Fist | `HandFistIcon` | Part Split · Sequential Clench | The palm and thumb stay grounded while the three curled knuckles clench downward in a tight sequence. |
| 685 | Hand Grab | `HandGrabIcon` | Part Split · Sequential Curl | The palm base stays planted while the thumb and fingers curl inward from their knuckle pivots in a staggered grab. |
| 686 | Hand Helping | `HandHelpingIcon` | Mechanical Axle · Wrist Tilt | The cuff stays anchored while the open helping hand tilts upward from the wrist joint in a welcoming reach. |
| 687 | Hand Metal | `HandMetalIcon` | Mechanical Axle | Hand tilts up from the wrist in a crisp nod |
| 688 | Hand Platter | `HandPlatterIcon` | Hinge & Frame · Cloche Lift | The serving hand, cuff, and platter tray remain steady while the cloche dome and top knob lift and tilt open. |
| 689 | Handbag | `HandbagIcon` | Mechanical Axle · Handle Sway | The arched handle stays anchored as the suspension point while the handbag body sways calmly beneath it. |
| 690 | Handle Bottom Right | `HandleBottomRightIcon` | Transfer Glide · Corner Resize | Both diagonal resize grip lines pull outward toward the bottom-right corner with a crisp causal stagger. |
| 691 | Hands Folded | `HandsFoldedIcon` | Part Split · Symmetrical Press | The cuffs and palm fold stay grounded while the pressed fingers lift and bow gently along the vertical centerline. |
| 692 | Handshake | `HandshakeIcon` | Mechanical Axle | Single calm grip press and settle |
| 693 | Hard Hat | `HardHatIcon` | Part Split | Helmet dome lifts slightly above the grounded brim |
| 694 | Hash | `HashIcon` | Part Split | Bars slide orthogonally into alignment |
| 695 | Hat Glasses | `HatGlassesIcon` | Hinge & Frame · Hat Tip | The glasses stay grounded below while the detective hat tips downward and tilts around its brim center. |
| 696 | Haze | `HazeIcon` | Part Split · Atmospheric Drift | The half-sun dome stays anchored while the two haze bands drift in opposing directions and the rays shimmer softly. |
| 697 | Hd | `HdIcon` | Draw & Trace · Badge Focus | The outer display frame remains static while the H and D letterforms trace cleanly into crisp focus left-to-right. |
| 698 | Hdmi Port | `HdmiPortIcon` | Part Split · Contact Seat | The trapezoidal HDMI shell stays grounded while the internal contact blade draws and latches horizontally across its center. |
| 699 | Heading 1 | `Heading1Icon` | Draw & Trace · Numeral Highlight | The H stem remains anchored while the numeral 1 traces on and settles cleanly into its baseline. |
| 700 | Heading 2 | `Heading2Icon` | Draw & Trace · Numeral Highlight | The H stem remains anchored while the numeral 2 traces smoothly along its curve and settles cleanly. |
| 701 | Heading 3 | `Heading3Icon` | Draw & Trace · Numeral Highlight | The H stem stays anchored while the upper and lower loops of numeral 3 draw sequentially top-to-bottom. |
| 702 | Heading 4 | `Heading4Icon` | Part Split | Digit lifts into emphasis as H shifts subtly left |
| 703 | Heading 5 | `Heading5Icon` | Draw & Trace · Numeral Highlight | The H stem stays anchored while the top bar and lower bowl of numeral 5 draw sequentially. |
| 704 | Heading 6 | `Heading6Icon` | Draw & Trace · Numeral Highlight | The H stem stays anchored while the numeral 6 stem draws downward into its lower loop, which settles around its own center. |
| 705 | Headphone Off | `HeadphoneOffIcon` | Off / Slash · Muted Host | The headphones remain anchored and dim gently to 0.78 opacity as the diagonal mute slash draws cleanly across them. |
| 706 | Headphones | `HeadphonesIcon` | Directional Gesture | Subtle arch flex and lift on rest axis. |
| 707 | Headset | `HeadsetIcon` | Mechanical Axle · Boom Mic | The headband stays anchored while the boom microphone swings upward from its earcup pivot and the earcups pulse softly. |
| 708 | Heart | `HeartIcon` | Directional Gesture | Quiet lub-dub pulse |
| 709 | Heart Crack | `HeartCrackIcon` | Draw & Trace · Fracture Line | The heart body gives a tight tension shudder around its lower center while the jagged crack traces downward from the cleft. |
| 710 | Heart Handshake | `HeartHandshakeIcon` | Draw & Trace · Continuous Clasp | The continuous single-stroke heart and clasped hands trace smoothly along the contour into the handshake center. |
| 711 | Heart Off | `HeartOffIcon` | Part Split · Draw | Heart recedes softly behind the diagonal slash |
| 712 | Heart Pulse | `HeartPulseIcon` | Part Split · Signal Wave | Heart outline delivers a quiet lub-dub beat around (12, 14) while the ECG waveform traces left-to-right across the chamber. |
| 713 | Heater | `HeaterIcon` | Part Split · Signal Wave | Radiator cabinet, feet, dials, and grille fins stay grounded while the two rising heat waves trace and shimmer upward in sequence. |
| 714 | Helicopter | `HelicopterIcon` | Mechanical Axle | Main rotor spins around mast (14, 3) and tail rotor whirs around (2, 12.5) as the fuselage pitches and hovers up. |
| 715 | Hexagon | `HexagonIcon` | Mechanical Axle | Regular hexagon rotates through one clean 60-degree symmetry detent around its geometric center (12, 12). |
| 716 | Highlighter | `HighlighterIcon` | Transfer Glide | Chisel tip and marker barrel glide across the baseline together with a slight forward tilt around contact point (5, 19). |
| 717 | Hiking Stick | `HikingStickIcon` | Mechanical Axle | Stick tilts forward from its planted bottom tip |
| 718 | Hockey Stick | `HockeyStickIcon` | Mechanical Axle | Stick winds back and swings from top grip (19, 5) while the puck reacts with a crisp vertical hop. |
| 719 | Hole | `HoleIcon` | Part Split · Depth Reveal | Outer rim ellipse remains anchored while the inner depth arc traces and recesses inward around (12, 12). |
| 720 | Home | `HomeIcon` | Draw & Trace | Door reveals cleanly along path |
| 721 | Hop | `HopIcon` | Mechanical Axle | Top stem stays anchored while the layered hop cone sways gently from its stem joint at (4.93, 4.93). |
| 722 | Hop Off | `HopOffIcon` | Off / Slash | Hop silhouette dims softly to 0.72 opacity while the diagonal slash draws across from (2, 2) to (22, 22). |
| 723 | Hospital | `HospitalIcon` | Part Split · Draw & Trace | Hospital tower and side wings stay grounded while the medical cross pulses around (12, 9) and the entrance arch reveals. |
| 724 | Hot Air Balloon | `HotAirBalloonIcon` | Part Split · Buoyant Ascent | Envelope inflates from collar (12, 18) and lifts upward as the suspended basket sways gently beneath it. |
| 725 | Hotel | `HotelIcon` | Compound Badge | Entrance doors settle as window rows blink calmly |
| 726 | Hourglass | `HourglassIcon` | Mechanical Axle | Smooth half-turn flip |
| 727 | Hourglass Cog | `HourglassCogIcon` | Compound Badge | Hourglass frame stays grounded while the corner cog rotates through one 45-degree tooth detent around its own axle (18, 18). |
| 728 | House Cog | `HouseCogIcon` | Compound Badge | House silhouette and door stay grounded while the corner cog rotates 45 degrees around its exact axle (18, 18). |
| 729 | House Crack Ground | `HouseCrackGroundIcon` | Mechanical Tilt & Crack | Ground contour stays anchored while the fault crack traces downward and the tilted house settles slightly on its foundation. |
| 730 | Houses | `HousesIcon` | Part Split · Draw & Trace | Foreground house stays anchored while the background house roof traces in and the front doorway reveals sequentially. |
| 731 | Ice Cream Bowl | `IceCreamBowlIcon` | Part Split · Staggered Scoops | Bowl, stem, and foot stay anchored while the three ice cream scoops hop and settle back into the rim in staggered sequence. |
| 732 | Ice Cream Cone | `IceCreamConeIcon` | Part Split · Scoop & Cone | Scoop dome lifts slightly and settles back onto the waffle rim as the cone gives a subtle grounded catch. |
| 733 | Ice Skate | `IceSkateIcon` | Transfer Glide | Skate glides forward along the ice while pitching slightly on its rocker and tracing the runner blade. |
| 734 | Image | `ImageIcon` | Transfer / Mask | Sun and ridge lift softly inside clipped frame. |
| 735 | Image Down | `ImageDownIcon` | Compound Badge | Image frame and sun stay anchored while the download arrow glides smoothly downward and returns. |
| 736 | Image Exclamation Point | `ImageExclamationPointIcon` | Compound Badge | Image frame stays stationary while the exclamation stem draws and pulses along its axis and the dot settles. |
| 737 | Image Off | `ImageOffIcon` | Off / Slash | The diagonal off-slash draws across the frame while the underlying image geometry dims slightly. |
| 738 | Image Up | `ImageUpIcon` | Transfer / Mask | Upload arrow rises cleanly inside its clipped region |
| 739 | Image Upscale | `ImageUpscaleIcon` | Part Split · Reveal | Outer target corners stay anchored while the inner thumbnail expands from its bottom-left corner and the diagonal arrow thrusts up-right. |
| 740 | Images | `ImagesIcon` | Part Split · Reveal | Stacked image layers separate smoothly along their diagonal axis as the front card shifts up-right and the back frame shifts down-left. |
| 741 | Import | `ImportIcon` | Transfer Glide | Box catches subtly while the import arrow descends into the clipped interior and re-enters smoothly from above. |
| 742 | Inbox | `InboxIcon` | Part Split | Tray settles as divider dips softly |
| 743 | Indian Rupee | `IndianRupeeIcon` | Draw & Trace | Horizontal bars draw left-to-right in sequence followed by the curved rupee stem and diagonal leg. |
| 744 | Infinity | `InfinityIcon` | Draw & Trace | Continuous figure-eight loop traces smoothly along its path and settles at rest. |
| 745 | Info | `InfoIcon` | Part Split · Draw | Stem lift and dot settle |
| 746 | Inspection Panel | `InspectionPanelIcon` | Part Split · Reveal | Outer panel stays stationary while the four corner fasteners pulse in clockwise sequence. |
| 747 | Italic | `ItalicIcon` | Mechanical Axle | Bottom serif stays grounded on the baseline while the stem and top serif lean smoothly into an italic slant. |
| 748 | Iteration CCW | `IterationCcwIcon` | Part Split · Hinge / Axle | Arc rotates counter-clockwise as arrow advances right |
| 749 | Iteration Cw | `IterationCwIcon` | Draw & Trace · Locked Joint | Circular arc traces clockwise with pathLength into the connected arrowhead, which draws and pulses at (6, 18) without detaching. |
| 750 | Jacket | `JacketIcon` | Draw & Trace | Jacket body and sleeves stay anchored while the center zipper draws smoothly and the collar lapels tuck inward. |
| 751 | Joystick | `JoystickIcon` | Mechanical Axle | Console base stays grounded while the stick and knob rock around the (12, 15) socket and the left button depresses. |
| 752 | Kanban | `KanbanIcon` | Part Split · Signal Wave | Three kanban columns draw sequentially downward from their shared top baseline. |
| 753 | Kayak | `KayakIcon` | Part Split · Hinge / Axle | Paddle rotates across the gently tilting hull |
| 754 | Kazakh Tenge | `KazakhTengeIcon` | Draw & Trace | Twin top bars strike across in sequence followed by the centered vertical stem. |
| 755 | Key | `KeyIcon` | Mechanical Axle | Key turns one smooth detent around bow |
| 756 | Key round | `KeyRoundIcon` | Mechanical Axle | Round key turns cleanly around bow center |
| 757 | Keyboard | `KeyboardIcon` | Part Split · Reveal | Keyboard frame stays stationary while keycaps tap in a staggered typing ripple followed by the spacebar. |
| 758 | Keyboard Off | `KeyboardOffIcon` | Off / Slash | Keyboard frame and keys dim subtly while the diagonal slash stroke draws cleanly from upper-left to lower-right. |
| 759 | Lambda | `LambdaIcon` | Draw & Trace | Primary S-curve spine draws first via pathLength, followed sequentially by the descending left leg. |
| 760 | Lamp | `LampIcon` | Mechanical Axle · Shade Tilt | Table lamp base and vertical stem remain anchored while the shade pivots gently around its top neck joint. |
| 761 | Lamp Ceiling | `LampCeilingIcon` | Part Split · Hinge / Axle | Shade sways from ceiling mount as bulb pulses subtly |
| 762 | Lamp Desk | `LampDeskIcon` | Mechanical Axle · Articulated Arm | Desk base stays planted while the hinged arm flexes back slightly at its socket and the lamp head aims downward around its neck joint. |
| 763 | Lamp Floor | `LampFloorIcon` | Mechanical Axle · Pole & Shade | Floor base remains grounded as the tall pole sways subtly from the base and the top shade tilts around the pole tip. |
| 764 | Lamp Wall Down | `LampWallDownIcon` | Hinge & Frame | Wall mount and curved arm remain fixed while the downward shade swivels around its arm joint. |
| 765 | Lamp Wall Up | `LampWallUpIcon` | Hinge & Frame | Wall mount and upward arm stay fixed while the sconce shade tilts smoothly around its base joint. |
| 766 | Land Plot | `LandPlotIcon` | Part Split · Flag & Survey Lines | Plot outline stays grounded while the surveyor flag waves around its planted base and the cross survey lines trace across the parcel. |
| 767 | Landmark | `LandmarkIcon` | Part Split · Rising Columns | Foundation step remains stationary while all four pillars rise sequentially from the base and the pediment roof settles onto them. |
| 768 | Languages | `LanguagesIcon` | Part Split · Dual Glyph Shift | Both script glyphs separate gently in opposite diagonal directions while the Latin crossbar traces smoothly across. |
| 769 | Laptop | `LaptopIcon` | Part Split | Lid folds gently toward its anchored base hinge |
| 770 | Laptop Minimal | `LaptopMinimalIcon` | Hinge & Frame | Desk base line stays stationary while the laptop display opens upward from its bottom hinge edge. |
| 771 | Laptop Minimal Off | `LaptopMinimalOffIcon` | Off / Slash | Split laptop frame and base dim slightly while the diagonal slash draws cleanly across the display. |
| 772 | Laser | `LaserIcon` | Part Split · Beam & Sparks | Focal reticle stays grounded while the incoming beam traces into the target, four radial sparks flare outward, and the exit beam fires left. |
| 773 | Lasso | `LassoIcon` | Draw & Trace | Knot circle and trailing rope stay anchored while the lasso loop traces around and cinches slightly toward the knot. |
| 774 | Lasso Select | `LassoSelectIcon` | Part Split · Loop & Cursor | Lasso boundary draws around the selection area while the pointer cursor clicks inward toward its tip. |
| 775 | Layers | `LayersIcon` | Part Split | Stacked planes fan vertically with causal stagger |
| 776 | Layers2 | `Layers2Icon` | Part Split · Stacked Lift | Lower layer remains grounded as the upper diamond layer lifts cleanly upward to reveal stack depth. |
| 777 | Layout Dashboard | `LayoutDashboardIcon` | Part Split | Bento tiles gently separate outward with stagger |
| 778 | Layout Freeform | `LayoutFreeformIcon` | Part Split · Layout Shift | Anchors the top-left block statically while the top-right and bottom-left freeform blocks stagger-glide outward along their canvas axes. |
| 779 | Layout List | `LayoutListIcon` | Part Split | List rows shift right in a calm causal cascade |
| 780 | Layout Panel Left | `LayoutPanelLeftIcon` | Part Split · Panel Slide | Anchors both right-hand cards statically while the left sidebar panel slides outward along the horizontal axis. |
| 781 | Layout Panel Top | `LayoutPanelTopIcon` | Part Split · Panel Slide | Anchors the lower column cards statically while the top header panel lifts upward along the vertical axis. |
| 782 | Layout Template | `LayoutTemplateIcon` | Part Split · Panel Slide | Anchors the main lower-left region while the top header lifts and the right sidebar slides outward in sequence. |
| 783 | Leaf | `LeafIcon` | Mechanical Axle | Leaf sways softly from its lower stem anchor |
| 784 | Leafy Green | `LeafyGreenIcon` | Mechanical Axle · Stem Sway | Pins the stem base at (2, 22) for a gentle breeze sway while the central vein traces cleanly up the leaf. |
| 785 | Leather | `LeatherIcon` | Draw & Trace | Traces the continuous leather hide contour smoothly around its silhouette via pathLength. |
| 786 | Leather Off | `LeatherOffIcon` | Off / Slash | Dims the stationary leather hide segments slightly while the diagonal slash draws cleanly across. |
| 787 | Lectern | `LecternIcon` | Mechanical Axle · Hinge & Frame | Anchors the pedestal and floor base while the reading desk tilts around its neck (12, 11) and the gooseneck lamp nods from (18, 6). |
| 788 | Lens | `LensIcon` | Mechanical Axle · Optical Glint | Anchors the outer circular lens barrel while the inner reflection arc and specular glint sweep around optical center (12, 12). |
| 789 | Lens Concave | `LensConcaveIcon` | Draw & Trace | Traces the inward-curving biconcave optical lens silhouette smoothly via pathLength. |
| 790 | Lens Convex | `LensConvexIcon` | Draw & Trace | Traces the outward-bulging biconvex optical lens silhouette smoothly via pathLength. |
| 791 | Letter A | `LetterAIcon` | Part Split | Crossbar lifts subtly as the frame gains emphasis |
| 792 | Letter C | `LetterCIcon` | Draw & Trace | Traces the open circular arc of the letter C counter-clockwise via pathLength. |
| 793 | Letter D | `LetterDIcon` | Draw & Trace | Traces the curved bowl and vertical stem of the letter D continuously via pathLength. |
| 794 | Letter E | `LetterEIcon` | Part Split · Draw & Trace | Draws the outer spine and arms first, then strokes the middle crossbar left-to-right. |
| 795 | Letter F | `LetterFIcon` | Part Split · Draw & Trace | Draws the vertical stem and top arm first, then strokes the center crossbar left-to-right. |
| 796 | Letter G | `LetterGIcon` | Draw & Trace | Traces the outer arc counter-clockwise into the inward horizontal spur via pathLength. |
| 797 | Letter H | `LetterHIcon` | Part Split · Draw & Trace | Draws the left and right vertical pillars sequentially, then connects the horizontal bridge across the middle. |
| 798 | Letter I | `LetterIIcon` | Draw & Trace | Traces the single centered vertical stem cleanly from bottom to top via pathLength. |
| 799 | Letter J | `LetterJIcon` | Mechanical Axle | Hook swings softly from its top anchor point |
| 800 | Letter K | `LetterKIcon` | Part Split · Draw & Trace | Draws the vertical spine first, followed in sequence by the upper diagonal arm and lower diagonal leg. |
| 801 | Letter L | `LetterLIcon` | Draw & Trace | Traces down the vertical stem and turns smoothly across the horizontal base foot via pathLength. |
| 802 | Letter M | `LetterMIcon` | Draw & Trace | Traces both peaks and the center valley in one continuous stroke via pathLength. |
| 803 | Letter N | `LetterNIcon` | Draw & Trace | Traces the left stem, diagonal cross-stroke, and right stem continuously via pathLength. |
| 804 | Letter O | `LetterOIcon` | Draw & Trace | Traces the circular letter O loop cleanly around its center via pathLength. |
| 805 | Letter P | `LetterPIcon` | Draw & Trace | The continuous P stroke traces smoothly via pathLength along its bowl and vertical stem. |
| 806 | Letter Q | `LetterQIcon` | Part Split · Draw & Trace | The O bowl traces around its circumference first while the diagonal tail draws crisply in sequence. |
| 807 | Letter R | `LetterRIcon` | Part Split · Hinge / Axle | Diagonal leg steps outward while stem steadies |
| 808 | Letter S | `LetterSIcon` | Draw & Trace | The serpentine S stroke traces fluidly via pathLength from top serif through both arcs to the base. |
| 809 | Letter Spacing | `LetterSpacingIcon` | Part Split · Rail Slide | The center A glyph stays anchored while the left and right margin guides glide symmetrically outward and return. |
| 810 | Letter T | `LetterTIcon` | Part Split · Draw & Trace | The vertical stem draws up first before the horizontal crossbar sweeps across to cap the T. |
| 811 | Letter U | `LetterUIcon` | Draw & Trace | The single U stroke traces smoothly down the left side, around the bottom bowl, and up the right. |
| 812 | Letter V | `LetterVIcon` | Draw & Trace | The sharp V stroke traces down to its lower apex and sweeps up to the right tip. |
| 813 | Letter W | `LetterWIcon` | Draw & Trace | The continuous zigzag W stroke traces smoothly through all four diagonals via pathLength. |
| 814 | Letter Y | `LetterYIcon` | Part Split | Upper arms widen slightly as stem settles down |
| 815 | Letter Z | `LetterZIcon` | Draw & Trace | The Z glyph draws in exact writing order from top bar through the diagonal to the bottom bar. |
| 816 | Letters | `LettersIcon` | Part Split · Staggered Sequence | The A, B, and C glyphs trace cleanly in reading order with slight causal stagger and in-place scale emphasis. |
| 817 | Library | `LibraryIcon` | Hinge & Frame | The left book spines stay anchored as the shelf stop while the leaning right spine tips upright toward them and settles back. |
| 818 | Library Big | `LibraryBigIcon` | Hinge & Frame | The upright book box and spine remain anchored while the leaning volume tips smoothly away on its lower corner pivot and rests back. |
| 819 | Life Buoy | `LifeBuoyIcon` | Mechanical Axle | Both concentric buoy rings stay crisp and stationary while the four radial stripe bands rotate one smooth 90° quarter-turn detent. |
| 820 | Ligature | `LigatureIcon` | Part Split · Draw & Trace | Both foot serifs remain grounded as the arching ligature bridge draws over from the f stem into the staggered crossbar and i stroke. |
| 821 | Lightbulb | `LightbulbIcon` | Part Split | Bulb expands gently while base rings soften |
| 822 | Lightbulb Off | `LightbulbOffIcon` | Off / Slash | The anchored bulb silhouette dims calmly while the diagonal slash draws sharply across from corner to corner. |
| 823 | Lighthouse | `LighthouseIcon` | Part Split · Signal Wave | The lighthouse tower, ground line, stripes, and lantern cap stay anchored while all seven beacon rays sweep outward in clockwise order. |
| 824 | Line Height | `LineHeightIcon` | Part Split · Rail Slide | The center A glyph stays anchored while the top and bottom guide bars glide symmetrically outward and return. |
| 825 | Line Squiggle | `LineSquiggleIcon` | Draw & Trace | Wavy stroke shifts right with subtle expansion |
| 826 | Line Style | `LineStyleIcon` | Part Split · Signal Wave | The bottom solid rule stays anchored as reference while the dashed and dotted rows cascade in cleanly from left to right. |
| 827 | Link | `LinkIcon` | Compound Badge | Halves latch toward center |
| 828 | Link Horizontal | `LinkHorizontalIcon` | Part Split · Transfer Glide | Both chain loops cinch gently inward as the connecting center bar contracts slightly to stay locked inside each mouth. |
| 829 | Link Horizontal Broken | `LinkHorizontalBrokenIcon` | Part Split · Transfer Glide | The left and right chain halves pull cleanly apart along the horizontal axis to open the break gap before settling back. |
| 830 | Link Horizontal Off | `LinkHorizontalOffIcon` | Off / Slash | Horizontal link halves and bridge bar stay anchored and soften to 0.68 opacity while the diagonal slash draws cleanly across them. |
| 831 | Link Interlocked | `LinkInterlockedIcon` | Part Split · Tension Pair | Upper-right and lower-left chain links pull subtly apart in opposite directions along the diagonal axis and settle back locked together. |
| 832 | Link Off | `LinkOffIcon` | Off / Slash | Diagonal link halves and center segments stay anchored and dim softly to 0.68 opacity while the diagonal slash draws cleanly across the break. |
| 833 | List | `ListIcon` | Draw & Trace · Cascade | Three bullet dots pulse subtly in place while their paired horizontal lines trace left-to-right in a staggered top-to-bottom cascade. |
| 834 | List Checks | `ListChecksIcon` | Draw & Trace · Check Cascade | The three list lines remain anchored statically while the upper and lower checkmarks sketch cleanly in sequence from left to right. |
| 835 | List Clock | `ListClockIcon` | Mechanical Axle · Clock Badge | The three list rows and clock bezel remain stationary while only the hands sweep one smooth clockwise revolution around the dial center. |
| 836 | List End | `ListEndIcon` | Draw & Trace · Locked Vertex | The three list rows stay anchored while the return bracket traces down to the endpoint and its arrowhead pulses locked at their shared vertex. |
| 837 | List Filter | `FunnelIcon` | Part Split | Staggered bar taper |
| 838 | List Indent Decrease | `ListIndentDecreaseIcon` | Part Split | Arrow and lines slide left in staggered sequence |
| 839 | List Indent Increase | `ListIndentIncreaseIcon` | Transfer Glide · Push | The left chevron drives rightward first while the three list rows follow smoothly with a subtle staggered indent shift. |
| 840 | List Ordered | `ListOrderedIcon` | Part Split · Sequence | The three list rows remain anchored with a subtle fade rhythm while numerals 1 and 2 pulse sequentially around their own centers. |
| 841 | List Restart | `ListRestartIcon` | Draw & Trace · Locked Vertex | The three list rows remain anchored while the curved restart arc traces continuously into its arrowhead locked at their shared vertex. |
| 842 | List Sort Ascending | `ListSortAscendingIcon` | Signal Wave · Ascending Bars | All three rows stay pinned at the left axis (x=3) and pulse outward sequentially from shortest top bar to longest bottom bar. |
| 843 | List Sort Descending | `ListSortDescendingIcon` | Part Split | Top and bottom bars cross toward sorted order |
| 844 | List Start | `ListStartIcon` | Draw & Trace · Locked Vertex | The three list rows stay anchored while the return bracket traces up to the top endpoint and its arrowhead pulses locked at their shared vertex. |
| 845 | List Todo | `ListTodoIcon` | Part Split · Check & Latch | The three list rows stay anchored while the top checkbox gives a crisp tactile latch pulse followed by the lower checkmark drawing left-to-right. |
| 846 | Loader | `LoaderIcon` | Mechanical Axle | Spokes advance one crisp 45-degree detent |
| 847 | Loader Pinwheel | `LoaderPinwheelIcon` | Mechanical Axle | Outer bezel circle stays anchored while the three inner pinwheel arcs rotate a crisp 120° detent around (12, 12). |
| 848 | Locate | `LocateIcon` | Part Split · Reticle Lock | Outer target ring stays anchored while the four cardinal crosshair ticks pinch inward 1.6px toward center and settle back. |
| 849 | Locate Fixed | `LocateFixedIcon` | Part Split | Crosshair ticks and inner reticle tighten to lock |
| 850 | Locate Off | `LocateOffIcon` | Off / Slash | Broken target arcs and cardinal ticks stay anchored and dim softly to 0.72 while the diagonal slash draws cleanly across. |
| 851 | Lock | `LockIcon` | Part Split | Shackle lifts, keyhole latches |
| 852 | Lock Keyhole | `LockKeyholeIcon` | Part Split · Shackle & Latch | Lock body stays grounded while the shackle rises 2.2px from its sockets and the keyhole pulses slightly on (12, 16). |
| 853 | Lock Keyhole Open | `LockKeyholeOpenIcon` | Hinge & Frame | Lock body stays grounded while the open shackle pivots -15° around its left socket (7, 10) and the keyhole pulses softly. |
| 854 | Lock open | `LockOpenIcon` | Mechanical Axle | Shackle rises and tilts further open |
| 855 | Log In | `LogInIcon` | Directional Gesture | Arrow advances inside the stationary doorframe |
| 856 | Log Out | `LogOutIcon` | Directional Gesture | Arrow exits outward from the stationary doorframe |
| 857 | Logs | `LogsIcon` | Draw & Trace | Prefix marker dots stay anchored while each row pulses in sequence and the three log entry bars draw left-to-right staggered. |
| 858 | Lollipop | `LollipopIcon` | Mechanical Axle | Swirl head turns one smooth 90-degree detent |
| 859 | Luggage | `LuggageIcon` | Part Split · Telescoping Rail | Suitcase body, axle bar, and both wheels stay grounded while the telescoping handle slides upward 2px and settles back. |
| 860 | Magnet | `MagnetIcon` | Mechanical Axle | Whole horseshoe magnet keeps its two pole caps locked while pulling toward its open poles and pivoting gently from (15, 8). |
| 861 | Mail | `MailIcon` | Part Split | Opens cleanly to MailOpenLu |
| 862 | Mail Clock | `MailClockIcon` | Mechanical Axle | Envelope and clock bezel stay anchored while the clock hands tick smoothly 60° around the dial axle (17, 17). |
| 863 | Mail Exclamation Point | `MailExclamationPointIcon` | Compound Badge | Envelope body and flap stay anchored while the exclamation stem jumps vertically and its dot pops subtly on (20, 22). |
| 864 | Mail Pen | `MailPenIcon` | Compound Badge | Envelope body and flap stay anchored while the corner pen rocks and glides slightly from its nib tip (14.2, 21.8). |
| 865 | Mail Question Mark | `MailQuestionMarkIcon` | Compound Badge | Envelope body and flap stay anchored while the question curve tilts gently from (20, 18.5) and draws in, with dot popping softly. |
| 866 | Mail Search | `MailSearchIcon` | Compound Badge | Envelope body and flap stay anchored while the locked magnifying lens and handle make a crisp local inspection sweep. |
| 867 | Mailbox | `MailboxIcon` | Hinge & Frame | Mailbox shell, arch door, and handle slot stay grounded while the side flag hinges upward -42° from its pin (15, 9). |
| 868 | Mails | `MailsIcon` | Compound Badge | Front and back envelopes separate cleanly |
| 869 | Mango | `MangoIcon` | Hinge & Frame | Stem stays anchored while the mango body sways like hanging fruit around the exact stem join at (17, 6). |
| 870 | Map | `MapIcon` | Part Split · Accordion Fold | Locked trifold panels flex horizontally like an accordion around (12, 12) while both vertical fold creases shimmer in sequence. |
| 871 | Map Pinned | `MapPinnedIcon` | Mechanical Axle | The folded map ground stays flat while the pin and inner dot lift upward together and drop firmly back onto their anchor point (12, 16.8). |
| 872 | Margin | `MarginIcon` | Hinge & Frame | The inner content square stays anchored while all four outer margin guides push symmetrically outward and settle back to rest. |
| 873 | Margin Bottom | `MarginBottomIcon` | Hinge & Frame | The inner box stays anchored while the bottom margin rule slides downward +1.8px and settles back cleanly. |
| 874 | Margin Horizontal | `MarginHorizontalIcon` | Hinge & Frame | The centered box stays anchored while the left and right margin guides glide symmetrically outward and return. |
| 875 | Margin Left | `MarginLeftIcon` | Hinge & Frame | The centered box stays anchored while the left margin rule slides outward -1.8px and settles back. |
| 876 | Margin Right | `MarginRightIcon` | Hinge & Frame | The centered box stays anchored while the right margin rule slides outward +1.8px and settles back. |
| 877 | Margin Top | `MarginTopIcon` | Part Split | Content block slides down away from the top rule |
| 878 | Margin Vertical | `MarginVerticalIcon` | Hinge & Frame | The centered box stays anchored while the top and bottom margin rules slide symmetrically outward and settle back. |
| 879 | Mars | `MarsIcon` | Draw & Trace | The circle stays anchored while the diagonal arrow shaft and chevron tip trace cleanly in sequence, locked at their shared vertex (21, 3). |
| 880 | Mars Stroke | `MarsStrokeIcon` | Draw & Trace | The circle stays anchored while the shaft, vertex-locked chevron tip, and perpendicular crossbar draw crisply in sequence. |
| 881 | Martini | `MartiniIcon` | Mechanical Axle | The flat base stays grounded while the bowl and stem tilt together in a gentle toast around their shared foot joint (12, 22). |
| 882 | Maximize | `MaximizeIcon` | Part Split · Transfer Glide | All four corner brackets glide outward diagonally along their own corner vectors and settle crisply back to rest without scaling stroke weight. |
| 883 | Maximize | `Maximize2Icon` | Part Split | Opposing corner arrows expand outward diagonally |
| 884 | Medal | `MedalIcon` | Mechanical Axle | The ribbon stays anchored above while the hanging medallion disc and numeral swing smoothly as a pendulum from the clasp (12, 12). |
| 885 | Megaphone | `MegaphoneIcon` | Mechanical Axle | Horn pivots upward from fixed grip |
| 886 | Megaphone Off | `MegaphoneOffIcon` | Off / Slash | The split megaphone strokes dim softly to 0.78 opacity in place while the diagonal mute slash draws cleanly across. |
| 887 | Memory Stick | `MemoryStickIcon` | Part Split | Module lifts cleanly from its contact pins |
| 888 | Menu | `MenuIcon` | Part Split | Bars slide and compact |
| 889 | Merge | `MergeIcon` | Draw & Trace | The left trunk stays grounded while the right branch draws into the merge junction and the top arrowhead traces and nudges upward. |
| 890 | Metronome | `MetronomeIcon` | Mechanical Axle | The metronome body and center tick stay grounded while the pendulum rod and attached circular weight swing rigidly around the base pivot (12, 17). |
| 891 | Mic | `MicIcon` | Directional Gesture | Capsule lifts in cradle |
| 892 | Mic Off | `MicOffIcon` | Part Split · Draw | Slash draws diagonally across muted capsule. |
| 893 | Mic Vocal | `MicVocalIcon` | Mechanical Axle | The trailing cord stays grounded while the microphone handle and capsule rock subtly backward and forward around the lower grip (6.2, 17.5). |
| 894 | Microchip | `MicrochipIcon` | Staggered Draw | The rectangular chip package and outer pins stay anchored while the three internal trace bars draw sequentially from top to bottom. |
| 895 | Microscope | `MicroscopeIcon` | Mechanical Axle | The base, stage, and curved arm remain grounded while the optical tube and eyepiece slide downward slightly to focus onto the specimen. |
| 896 | Microwave | `MicrowaveIcon` | Pulse / State | The microwave chassis, feet, and side control bar stay grounded while the viewing window pulses gently as the door illuminates. |
| 897 | Midi Port | `MidiPortIcon` | Staggered Draw | The circular DIN shell and top notch remain anchored while the five pin holes pulse sequentially around the lower arc. |
| 898 | Milestone | `MilestoneIcon` | Mechanical Axle | Signpost arrow shifts right and tilts on its pole |
| 899 | Milk | `MilkIcon` | Liquid / Sway | The milk bottle outline and cap stay grounded while the liquid surface wave ripples softly across its centerline. |
| 900 | Milk Off | `MilkOffIcon` | Off / Slash | The split milk bottle and wave dim softly to 0.78 opacity while the diagonal slash draws cleanly top-left to bottom-right. |
| 901 | Minimize | `MinimizeIcon` | Directional Convergence | All four corner brackets tuck inward diagonally toward the center (12, 12) and return cleanly to rest. |
| 902 | Minimize | `Minimize2Icon` | Part Split | Opposing corner arrows draw inward diagonally |
| 903 | Minus | `MinusIcon` | Directional Gesture | Subtle horizontal compression |
| 904 | Mirror Rectangular | `MirrorRectangularIcon` | Staggered Draw | The rectangular mirror frame stays anchored while the two diagonal sheen lines sweep across the glass surface in sequence. |
| 905 | Mirror Round | `MirrorRoundIcon` | Staggered Draw | The round mirror stand and circular bezel stay grounded while the two diagonal sheen lines draw across the glass in sequence. |
| 906 | Monitor | `MonitorIcon` | Mechanical Axle | The monitor base and neck stay anchored on the desk while the display panel tilts subtly upward and settles back. |
| 907 | Monitor Activity | `MonitorActivityIcon` | Draw / Telemetry | The monitor frame and stand stay grounded while the interior EKG heartbeat trace draws smoothly across the screen. |
| 908 | Monitor Cog | `MonitorCogIcon` | Compound Badge | The monitor frame and stand stay anchored while the corner gear rotates cleanly by one 45° detent around its exact axle (18, 6). |
| 909 | Monitor Down | `MonitorDownIcon` | Directional Transfer | The monitor frame and stand stay grounded while the downward arrow dips gently into the screen and settles back. |
| 910 | Monitor Off | `MonitorOffIcon` | Off / Slash | The split monitor frame and stand dim softly to 0.78 opacity while the diagonal slash draws cleanly top-left to bottom-right. |
| 911 | Monitor Pc | `MonitorPcIcon` | Staggered Draw | The desktop monitor and PC tower stay grounded while the tower drive bays draw across and the power indicator dot pulses below. |
| 912 | Monitor Up | `MonitorUpIcon` | Directional Transfer | The monitor frame and stand stay grounded while the upward arrow lifts smoothly inside the screen and settles back. |
| 913 | Moon | `MoonIcon` | Mechanical Axle | Calm crescent rock |
| 914 | Mop | `MopIcon` | Mechanical Axle | Mop sweeps side-to-side around handle pivot (22,2). |
| 915 | Moped | `MopedIcon` | Directional Transfer | The moped glides smoothly forward while its frame bounces slightly on suspension above the rotating wheels. |
| 916 | More Horizontal | `MoreHorizontalIcon` | Part Split | Staggered horizontal wave |
| 917 | More Vertical | `MoreVerticalIcon` | Part Split | Staggered vertical ripple |
| 918 | Mosque | `MosqueIcon` | Draw / Reveal | The mosque walls and minaret stay firmly grounded while the crescent finial pulses softly and the arched doorway draws upward. |
| 919 | Motorbike | `MotorbikeIcon` | Directional Transfer | The motorbike glides forward while its upper chassis pitches gently back under acceleration over the grounded wheels. |
| 920 | Mound Shovel | `MoundShovelIcon` | Mechanical Axle | The dirt mound stays firmly anchored while the shovel blade, shaft, and grip lift upward slightly out of the soil and settle back. |
| 921 | Mountain | `MountainIcon` | Draw / Reveal | The mountain range anchors cleanly at its base while the twin-peak contour draws sharply around the summit. |
| 922 | Mouse | `MouseIcon` | Directional Gesture | Scroll wheel ticks smoothly down inside MouseLu. |
| 923 | Mouse Left | `MouseLeftIcon` | Compound Badge | The mouse body and center divider stay grounded while the left-click indicator dot pulses cleanly around (7, 4). |
| 924 | Mouse Off | `MouseOffIcon` | Off / Slash | The split mouse silhouette dims softly to 0.78 opacity while the diagonal slash draws cleanly top-left to bottom-right. |
| 925 | Mouse Pointer | `MousePointerIcon` | Mechanical Axle | The pointer arrow and attached tail press slightly toward the top-left hotspot (3.2, 3.2) and return crisply to rest. |
| 926 | Mouse Pointer 2 | `MousePointer2Icon` | Mechanical Axle | The pointer arrow performs a crisp click press toward its tip (3.2, 3.2) and springs cleanly back to rest. |
| 927 | Mouse Pointer 2 Off | `MousePointer2OffIcon` | Off / Slash | The split cursor silhouette dims softly to 0.78 opacity while the diagonal slash draws cleanly across it. |
| 928 | Mouse Pointer Ban | `MousePointerBanIcon` | Off / Slash | The cursor arrow stays stationary while the ban circle anchors firmly and its diagonal slash draws cleanly across (16, 16). |
| 929 | Mouse Pointer Click | `MousePointerClickIcon` | Acknowledge / Burst | The cursor arrow presses crisply toward its tip while the four radiating click rays pulse outward from (9, 9) and fade cleanly back. |
| 930 | Mouse Right | `MouseRightIcon` | Directional Gesture | Right-click dot presses down & scales 1.12x. |
| 931 | Mouth | `MouthIcon` | Pulse / Speech | The inner lip crease holds steady while the full lip contour opens subtly along the vertical midline (12, 12). |
| 932 | Mouth Off | `MouthOffIcon` | Off / Slash | The split lips dim softly to 0.78 opacity while the diagonal slash draws cleanly top-left to bottom-right. |
| 933 | Move | `MoveIcon` | Directional Expansion | The crossed axes stay anchored while all four cardinal arrowheads push outward simultaneously and settle back. |
| 934 | Move 3 d | `Move3dIcon` | Directional Transfer | The X/Y axis arrows nudge outward subtly while the Z-axis diagonal line draws out from the origin (5, 19). |
| 935 | Move Diagonal | `MoveDiagonalIcon` | Directional Expansion | The connecting shaft holds steady while both opposing corner arrowheads expand outward diagonally and settle back. |
| 936 | Move Diagonal 2 | `MoveDiagonal2Icon` | Directional Expansion | The connecting shaft holds steady while both opposing corner arrowheads expand outward diagonally and settle back. |
| 937 | Move Down | `MoveDownIcon` | Part Split | Arrowhead leads ahead of the shaft downward |
| 938 | Move Down Left | `MoveDownLeftIcon` | Directional Transfer | The locked arrow shaft and head glide crisply down-left along their exact vector and settle back to rest. |
| 939 | Move Down Right | `MoveDownRightIcon` | Directional Gesture | Arrow glides 2.4px down-right and returns. |
| 940 | Move Horizontal | `MoveHorizontalIcon` | Directional Expansion | The horizontal bar stays anchored while both opposing arrowheads expand outward left and right and return cleanly. |
| 941 | Move Left | `MoveLeftIcon` | Part Split | Arrowhead leads ahead of the shaft to the left |
| 942 | Move Right | `MoveRightIcon` | Part Split | Arrowhead leads ahead of the shaft to the right |
| 943 | Move Up | `MoveUpIcon` | Part Split | Arrowhead leads ahead of the shaft upward |
| 944 | Move Up Left | `MoveUpLeftIcon` | Directional Transfer | The locked arrow shaft and head glide crisply up-left along their exact vector and settle back to rest. |
| 945 | Move Up Right | `MoveUpRightIcon` | Directional Transfer | The locked arrow shaft and head glide crisply up-right along their exact vector and settle back to rest. |
| 946 | Move Vertical | `MoveVerticalIcon` | Directional Expansion | The vertical axis bar stays anchored while the top and bottom arrowheads push outward vertically and settle back. |
| 947 | Music | `MusicIcon` | Mechanical Axle | Beamed note tilts buoyantly around its base. |
| 948 | Navigation | `NavigationIcon` | Mechanical Axle | Pointer tilts and advances along its nose vector |
| 949 | Navigation Off | `NavigationOffIcon` | Off / Slash | The split navigation arrow dims softly to 0.78 opacity while the diagonal slash draws cleanly top-left to bottom-right. |
| 950 | Navigation Vertical | `NavigationVerticalIcon` | Directional Transfer | The compass pointer surges crisply upward along its heading vector and settles gently back to rest. |
| 951 | Navigation Vertical Off | `NavigationVerticalOffIcon` | Off / Slash | The split vertical navigation pointer dims softly to 0.78 opacity while the diagonal slash draws cleanly across it. |
| 952 | Nepali Rupee | `NepaliRupeeIcon` | Compound Badge | Top bar, stem, and curve draw in sequence. |
| 953 | Network | `NetworkIcon` | Staggered Pulse | The connecting bus lines stay anchored while the top node pulses first and the bottom left and right nodes respond in sequence. |
| 954 | Newspaper | `NewspaperIcon` | Staggered Draw | The folded newspaper frame stays anchored while the headline block pulses softly and the two article lines draw in sequence. |
| 955 | Nfc | `NfcIcon` | Signal / Wave | The four curved NFC arcs ripple outward in opacity from the innermost ring to the outermost wave. |
| 956 | Nigerian Naira | `NigerianNairaIcon` | Staggered Draw | The N glyph stays grounded while its twin horizontal currency bars draw cleanly across from left to right in sequence. |
| 957 | Notebook | `NotebookIcon` | Part Split · Hinge / Axle | Spine rule and binding rings nudge left. |
| 958 | Notebook Pen | `NotebookPenIcon` | Mechanical Axle | Pen rocks cleanly across the notebook corner. |
| 959 | Notebook Tabs | `NotebookTabsIcon` | Staggered Draw | The notebook body and spiral rings stay grounded while the three right-hand divider tabs draw outward in sequence. |
| 960 | Notebook Text | `NotebookTextIcon` | Staggered Draw | The notebook body and spiral rings stay anchored while the three interior note lines draw cleanly top to bottom. |
| 961 | Notepad Text | `NotepadTextIcon` | Staggered Draw | The notepad frame and top rings stay anchored while the three interior lines draw cleanly from top to bottom. |
| 962 | Notepad Text Dashed | `NotepadTextDashedIcon` | Staggered Draw | The dashed notepad border stays steady while the three interior note lines draw top to bottom with a subtle causal stagger. |
| 963 | Numbers | `NumbersIcon` | Staggered Draw | The digits 1, 2, and 3 draw sequentially in place with subtle vertical settle. |
| 964 | Nut | `NutIcon` | Mechanical Axle | The acorn/nut cap and stem sway gently as a single connected top while the lower nut body stays anchored. |
| 965 | Nut Off | `NutOffIcon` | Off / Slash | The split nut silhouette dims softly to 0.78 opacity while the diagonal slash draws cleanly top-left to bottom-right. |
| 966 | Octagon | `OctagonIcon` | Mechanical Axle | Single 45° detent around center pivot (12,12). |
| 967 | Octagon Exclamation Point | `OctagonExclamationPointIcon` | Alert / Attention | The octagon frame pulses softly while the exclamation stem draws downward and the dot pops below. |
| 968 | Omega | `OmegaIcon` | Draw / Reveal | The classical omega symbol traces cleanly along its arc from left foot to right foot while staying anchored at y=20. |
| 969 | Opacity | `OpacityIcon` | Pulse / State | The solid corner border stays anchored while the checkerboard dot field fades softly down and returns to full opacity. |
| 970 | Option | `OptionIcon` | Staggered Draw | The branched option key path traces smoothly from top-left to bottom-right while the upper-right bar draws in sequence. |
| 971 | Orbit | `OrbitIcon` | Mechanical Axle | Outer arcs and planets orbit 45° around core. |
| 972 | Origami | `OrigamiIcon` | Mechanical Axle | The folded paper body stays grounded while the upper-right wing flap rocks subtly around its central crease (12, 12). |
| 973 | Package | `PackageIcon` | Directional Gesture | Isometric parcel lifts with subtle scale |
| 974 | Package 2 | `Package2Icon` | Draw / Seal | The box silhouette stays anchored while the horizontal rim seam and top center tape line draw cleanly shut. |
| 975 | Package Open | `PackageOpenIcon` | Mechanical Axle | The lower box base stays grounded while the flared top flaps lift slightly upward as the package opens. |
| 976 | Package Pen | `PackagePenIcon` | Compound Badge | The isometric package stays anchored while the corner pen pivots delicately from its nib tip (13.3, 21.8) in a writing motion. |
| 977 | Package Question Mark | `PackageQuestionMarkIcon` | Compound Badge | The isometric package stays grounded while the corner question curve draws and lifts subtly before its dot pops below. |
| 978 | Package Search | `PackageSearchIcon` | Compound Badge | The isometric package stays grounded while the locked corner magnifier performs a smooth inspection sweep around (18.5, 16.5). |
| 979 | Paint Bucket | `PaintBucketIcon` | Liquid / Sway | The paint bucket tips gently forward around (11, 12) while the paint droplet settles downward below the spout. |
| 980 | Paint Gun | `PaintGunIcon` | Acknowledge / Spray | The spray gun body stays grounded while the mist droplets pulse outward from the nozzle in a crisp burst. |
| 981 | Paint Roller | `PaintRollerIcon` | Directional Transfer | The handle and arm stay anchored while the top roller cylinder slides smoothly along its axis and settles back. |
| 982 | Paintbrush | `PaintbrushIcon` | Mechanical Axle | Restrained brush sweep |
| 983 | Paintbrush Vertical | `PaintbrushVerticalIcon` | Mechanical Axle | The paintbrush sweeps smoothly left-to-right from its grip handle pivot (12, 19) with bristle groove emphasis. |
| 984 | Palette | `PaletteIcon` | Mechanical Axle | Gentle wrist tilt |
| 985 | Panda | `PandaIcon` | Mechanical Axle | Head tilts playfully -9° with gentle lift. |
| 986 | Panel Bottom | `PanelBottomIcon` | Directional Gesture | Bottom drawer divider glides upward inside the frame |
| 987 | Panel Bottom Close | `PanelBottomCloseIcon` | Directional Transfer | The window frame stays anchored while the bottom divider settles slightly down as the chevron points downward. |
| 988 | Panel Bottom Dashed | `PanelBottomDashedIcon` | Dashed / Signal | The outer frame stays anchored while the dashed bottom divider segments ripple softly left-to-right. |
| 989 | Panel Bottom Open | `PanelBottomOpenIcon` | Directional Transfer | The window frame stays anchored while the chevron rises smoothly upward to open the bottom panel. |
| 990 | Panel Left | `PanelLeftIcon` | Directional Gesture | Left sidebar divider glides open inside the frame |
| 991 | Panel Left Close | `PanelLeftCloseIcon` | Directional Transfer | The window frame and sidebar divider stay anchored while the chevron nudges left to collapse the sidebar. |
| 992 | Panel Left Dashed | `PanelLeftDashedIcon` | Dashed / Signal | The outer frame stays anchored while the dashed left sidebar divider ripples softly top-to-bottom. |
| 993 | Panel Left Right Dashed | `PanelLeftRightDashedIcon` | Dashed / Signal | The outer frame stays anchored while the left and right dashed sidebar dividers ripple gently in alternating phase. |
| 994 | Panel Right | `PanelRightIcon` | Directional Gesture | Right sidebar divider glides open inside the frame |
| 995 | Panel Right Close | `PanelRightCloseIcon` | Part Split | Divider and chevron slide right to close panel. |
| 996 | Panel Right Dashed | `PanelRightDashedIcon` | Dashed / Signal | The outer frame stays anchored while the dashed right sidebar divider ripples softly top-to-bottom. |
| 997 | Panel Right Open | `PanelRightOpenIcon` | Directional Transfer | The window frame and right divider stay anchored while the chevron nudges left to reveal the right sidebar. |
| 998 | Panel Top | `PanelTopIcon` | Directional Gesture | Top header divider glides downward inside the frame |
| 999 | Panel Top Bottom Dashed | `PanelTopBottomDashedIcon` | Dashed / Signal | The outer frame stays anchored while the top and bottom dashed dividers ripple softly in alternating phase. |
| 1000 | Panel Top Close | `PanelTopCloseIcon` | Directional Transfer | The window frame and top divider stay anchored while the chevron nudges upward to collapse the top panel. |
| 1001 | Panel Top Dashed | `PanelTopDashedIcon` | Dashed / Signal | The outer frame stays anchored while the dashed top divider ripples softly left-to-right. |
| 1002 | Panel Top Open | `PanelTopOpenIcon` | Directional Transfer | The window frame and top divider stay anchored while the chevron nudges downward to reveal the top panel. |
| 1003 | Panels Left Bottom | `PanelsLeftBottomIcon` | Staggered Draw | The window frame stays anchored while the vertical sidebar divider and horizontal bottom divider draw cleanly in sequence. |
| 1004 | Panels Right Bottom | `PanelsRightBottomIcon` | Part Split | Split rails shift right and down symmetrically. |
| 1005 | Panels Top Left | `PanelsTopLeftIcon` | Staggered Draw | The window frame stays anchored while the top header bar and left sidebar divider draw cleanly in sequence. |
| 1006 | Paperclip | `PaperclipIcon` | Mechanical Axle | Sways from top bend |
| 1007 | Parallelogram | `ParallelogramIcon` | Draw / Reveal | The slanted parallelogram shears gently along its horizontal axis and traces cleanly back to rest. |
| 1008 | Parasol | `ParasolIcon` | Mechanical Axle | The ground line stays flat while the tilted parasol pole and canopy rock smoothly together from the ground base (18.2, 21). |
| 1009 | Parentheses | `ParenthesesIcon` | Directional Expansion | The left and right curved parentheses breathe outward horizontally in opposite directions and return cleanly. |
| 1010 | Park | `ParkIcon` | Float / Sway | The park bench and ground stay anchored while the tree canopy sways gently from its trunk and the sun pulses softly above. |
| 1011 | Parking Meter | `ParkingMeterIcon` | Mechanical Axle | The parking meter post and housing stay anchored while the dial needle arc sweeps slightly around the meter center (12, 9). |
| 1012 | Party Popper | `PartyPopperIcon` | Compound Badge | Cone kicks back while confetti arcs lift up-right. |
| 1013 | Pause | `PauseIcon` | Part Split | Bars breathe outward slightly around their midpoints. |
| 1014 | Paw Print | `PawPrintIcon` | Staggered Pulse | The main paw pad presses softly while the three toe pads pop sequentially around their individual centers. |
| 1015 | Pc Case | `PcCaseIcon` | Staggered Draw | The PC tower chassis stays anchored while the drive bay lines draw across and the power LED pulses softly below. |
| 1016 | Pen | `PenIcon` | Mechanical Axle | The pen rocks smoothly around its nib tip (2.5, 21.5) in a brief natural writing stroke. |
| 1017 | Pen Off | `PenOffIcon` | Off / Slash | The split pen silhouette dims softly to 0.78 opacity while the diagonal slash draws cleanly top-left to bottom-right. |
| 1018 | Pencil | `PencilIcon` | Mechanical Axle | Writes a gentle stroke |
| 1019 | Pencil Off | `PencilOffIcon` | Draw & Trace | Diagonal slash draws across static PencilOffLu. |
| 1020 | Pencil Ruler | `PencilRulerIcon` | Mechanical Axle | The diagonal ruler stays anchored behind while the crossed pencil pivots subtly around its tip (2.5, 21.5). |
| 1021 | Pentagon | `PentagonIcon` | Draw / Reveal | The geometric pentagon traces cleanly along its perimeter and pulses gently around its visual center (12, 12). |
| 1022 | Percent | `PercentIcon` | Part Split | Rings slide inward along slash diagonal |
| 1023 | Perfume Bottle | `PerfumeBottleIcon` | Acknowledge / Spray | The perfume bottle and bulb stay anchored while the atomizer mist dots drift softly left and pulse in opacity. |
| 1024 | Person | `PersonIcon` | Pulse / State | The standing figure stays grounded while the head nods subtly and the arms lift softly from the shoulders. |
| 1025 | Person Arms Spread | `PersonArmsSpreadIcon` | Float / Sway | The torso and legs stay anchored while the outspread arms lift gently upward and settle back. |
| 1026 | Person Cycling | `PersonCyclingIcon` | Directional Transfer | The cyclist glides smoothly forward while the rider leans slightly into the sprint above the grounded wheels. |
| 1027 | Person Ellipse | `PersonEllipseIcon` | Part Split | Figure lifts cleanly as floor ellipse widens. |
| 1028 | Person Height | `PersonHeightIcon` | Staggered Draw | The standing figure stays anchored while the height ruler ticks sweep gently from bottom to top. |
| 1029 | Person Running | `PersonRunningIcon` | Directional Transfer | The runner surges forward with a slight forward lean and vertical stride bounce before settling back. |
| 1030 | Person Sitting | `PersonSittingIcon` | Mechanical Axle | The chair stays anchored while the seated figure leans subtly forward and gives a calm nod. |
| 1031 | Person Swimming | `PersonSwimmingIcon` | Multi-part glide + wave flow | Waves glide gently horizontally while the swimmer bobs forward along the waterline. |
| 1032 | Person Walking | `PersonWalkingIcon` | Multi-part stride cadence | Legs stride subtly from the hip while the torso bobs and advances forward. |
| 1033 | Person Walking Cane | `PersonWalkingCaneIcon` | Multi-part stride + cane swing | Leading leg/cane steps gently forward while torso glides with a subtle walking cadence. |
| 1034 | Person Walking Stick | `PersonWalkingStickIcon` | Mechanical Axle | Figure leans forward 8° along stride axis. |
| 1035 | Person Wheelchair | `PersonWheelchairIcon` | Multi-part wheel roll + forward glide | The wheel arc rotates gently forward around its hub as the figure glides ahead. |
| 1036 | Person Wheelchair Mobility | `PersonWheelchairMobilityIcon` | Multi-part rolling glide | Both wheel arcs rotate softly forward while the athlete leans into motion. |
| 1037 | Persons Holding Hands | `PersonsHoldingHandsIcon` | Multi-part connected sway | Heads nod gently while the joined hands arc subtly rises in unison. |
| 1038 | Phi | `PhiIcon` | Multi-part glyph draw | The circle settles around the center while the vertical stem draws cleanly top to bottom. |
| 1039 | Philippine Peso | `PhilippinePesoIcon` | Multi-part currency bar draw | The P-stem stays grounded while the two horizontal currency bars draw cleanly in sequence. |
| 1040 | Phone | `PhoneIcon` | Mechanical Axle | Single damped handset ring tilt |
| 1041 | Phone Forwarded | `PhoneForwardedIcon` | Compound badge arrow glide | Handset stays anchored while the forward arrow slides cleanly right along its shaft. |
| 1042 | Phone Incoming | `PhoneIncomingIcon` | Compound badge diagonal glide | Handset stays anchored while the incoming arrow moves inward down-left toward it. |
| 1043 | Phone Log | `PhoneLogIcon` | Part Split · Draw | Two log bars draw left-to-right with stagger. |
| 1044 | Phone Missed | `PhoneMissedIcon` | Compound badge X draw | Handset stays anchored while the missed-call X strokes draw cleanly in sequence. |
| 1045 | Phone off | `PhoneOffIcon` | Part Split · Draw | Slash draws cleanly across dimmed handset |
| 1046 | Phone Outgoing | `PhoneOutgoingIcon` | Compound badge diagonal glide | Handset stays anchored while the outgoing arrow moves outward up-right. |
| 1047 | Pi | `PiIcon` | Multi-part sequential stroke draw | Top bar draws across first, followed by the two vertical stems settling cleanly into place. |
| 1048 | Piano | `PianoIcon` | Multi-part key ripple | Piano cabinet stays grounded while the four vertical key dividers ripple down in sequence. |
| 1049 | Pickaxe | `PickaxeIcon` | Physical tool swing | The pickaxe pivots decisively from its handle grip as if striking downward. |
| 1050 | Picture In Picture | `PictureInPictureIcon` | Multi-part corner dock shift | The diagonal arrow guides the inset window gently toward the bottom-right dock. |
| 1051 | Picture In Picture 2 | `PictureInPicture2Icon` | Multi-part inset pop | The main screen frame stays anchored while the inset window scales up slightly in place. |
| 1052 | Pilcrow | `PilcrowIcon` | Multi-part glyph draw | The curved bowl draws cleanly before the two vertical stems lock into place. |
| 1053 | Pilcrow Left | `PilcrowLeftIcon` | Multi-part directional arrow slide | The pilcrow glyph stays anchored while the bottom left arrow glides decisively left. |
| 1054 | Pilcrow Right | `PilcrowRightIcon` | Multi-part directional arrow slide | The pilcrow glyph stays anchored while the bottom right arrow glides decisively right. |
| 1055 | Pill | `PillIcon` | Multi-part capsule tilt | The capsule rotates playfully around its center seam while the center line settles. |
| 1056 | Pill Bottle | `PillBottleIcon` | Multi-part cap lift | Bottle body stays grounded while the child-safety cap lifts cleanly upward. |
| 1057 | Pin | `PinIcon` | Directional Gesture | Vertical anchor drop |
| 1058 | Pin Off | `PinOffIcon` | Draw & Trace | Slash draws across pin |
| 1059 | Pipette | `PipetteIcon` | Mechanical Axle | Tip-anchored draw-up |
| 1060 | Pizza | `PizzaIcon` | Multi-part slice tilt | The slice rocks gently from its tip while the toppings subtly pop in sequence. |
| 1061 | Plane | `PlaneIcon` | Semantic flight vector | The airplane glides forward along its nose direction toward the upper-right and settles back. |
| 1062 | Plane Landing | `PlaneLandingIcon` | Mechanical Axle | Plane glides down onto anchored runway line. |
| 1063 | Plane Off | `PlaneOffIcon` | Multi-part slash draw | Plane silhouette holds still while the cancellation slash draws decisively diagonally. |
| 1064 | Plane Takeoff | `PlaneTakeoffIcon` | Semantic climb above runway | Runway stays stationary while the aircraft climbs smoothly up-right with a slight nose-up pitch, starting strictly at rest. |
| 1065 | Plant Pot | `PlantPotIcon` | Multi-part organic growth sway | The pot stays grounded while the sprout rises gently and sways from the soil line. |
| 1066 | Play | `PlayIcon` | Directional Gesture | Forward nudge along axis |
| 1067 | Play Off | `PlayOffIcon` | Multi-part slash draw | The split play triangle stays anchored while the diagonal off slash draws through it. |
| 1068 | Playing Cards | `PlayingCardsIcon` | Multi-part card fan + pip pulse | The back card peeks out slightly to the left while the front card's diamond pip pulses. |
| 1069 | Playing Cards Fan | `PlayingCardsFanIcon` | Multi-part card fan spread | The back card anchors the stack while the left and right cards fan outward slightly. |
| 1070 | Plug | `PlugIcon` | Directional Gesture | Plug body pushes down 2.2px onto anchored cord. |
| 1071 | Plug 2 | `Plug2Icon` | Multi-part plug seating | Both prongs push gently downward into the socket rim as the body gives a crisp click. |
| 1072 | Plus | `PlusIcon` | Mechanical Axle | Crisp 90° turn |
| 1073 | Pocket Knife | `PocketKnifeIcon` | Multi-part tool fold pivot | The secondary blade pivots slightly outward from the right hinge while the main handle stays anchored. |
| 1074 | Podcast | `PodcastIcon` | Part Split | Broadcast arcs ripple around fixed mic |
| 1075 | Podium | `PodiumIcon` | Multi-part tier rise | The center first-place column rises proudly from its baseline while the #1 numeral lifts with it. |
| 1076 | Pointer | `PointerIcon` | Multi-part click press | The hand cursor presses gently down-right to signify a crisp tap action. |
| 1077 | Pointer Off | `PointerOffIcon` | Multi-part slash draw | The pointer silhouette stays grounded while the cancellation slash draws diagonally across it. |
| 1078 | Popcorn | `PopcornIcon` | Directional Gesture | Popcorn crown lifts -2.2px and expands 1.07x. |
| 1079 | Popsicle | `PopsicleIcon` | Physical stick pivot sway | The popsicle pivots gently from the base of its wooden stick. |
| 1080 | Pound Sterling | `PoundSterlingIcon` | Multi-part currency draw | The main glyph curve draws up into place followed by the horizontal crossbar. |
| 1081 | Power | `PowerIcon` | Multi-part switch detent | The center stem presses downward slightly as the outer ring pulses in acknowledgement. |
| 1082 | Power Off | `PowerOffIcon` | Multi-part slash draw | The broken power ring stays anchored while the cancellation slash draws diagonally across. |
| 1083 | Presentation | `PresentationIcon` | Multi-part screen reveal | Top rail and easel stand stay grounded while the presentation board draws down slightly. |
| 1084 | Printer | `PrinterIcon` | Directional Gesture | Output sheet feeds smoothly downward. |
| 1085 | Printer 3 d | `Printer3dIcon` | Multi-part print head traverse | Printer frame and base stay anchored while the print head slides laterally across its rail. |
| 1086 | Projector | `ProjectorIcon` | Multi-part light beam flare | Projector body holds steady while the top three light rays draw outward in sequence. |
| 1087 | Proportions | `ProportionsIcon` | Multi-part grid reveal | Outer frame stays anchored while the internal proportion dividers draw cleanly into place. |
| 1088 | Pull Request | `GitPullRequestIcon` | Part Split · Draw | PR route traces down toward the target node. |
| 1089 | Puzzle | `PuzzleIcon` | Single-path mechanical seat | The puzzle piece turns gently and seats firmly with a subtle scale acknowledgement. |
| 1090 | Pyramid | `PyramidIcon` | Multi-part ridge draw | The outer pyramid silhouette anchors while the central vertical ridge draws cleanly top to bottom. |
| 1091 | Question Mark | `QuestionMarkIcon` | Multi-part glyph draw + dot pop | The question curve draws downward before the period dot gives a gentle pop. |
| 1092 | Quote | `QuoteIcon` | Part Split | Marks lift slightly with causal stagger |
| 1093 | Rabbit | `RabbitIcon` | Multi-part gentle hop | The rabbit performs one crisp upward hop while staying balanced. |
| 1094 | Radar | `RadarIcon` | Mechanical Axle | Sweep arm turns 90° around center pivot (12,12). |
| 1095 | Radiation | `RadiationIcon` | Symmetric rotational detent | The three trefoil blades rotate smoothly by one 60° mechanical detent around the central core. |
| 1096 | Radical | `RadicalIcon` | Single-path stroke draw | The square-root symbol draws continuously from its left tail to the right vinculum bar. |
| 1097 | Radio | `RadioIcon` | Part Split | Inner and outer broadcast arcs radiate sequentially. |
| 1098 | Radio Off | `RadioOffIcon` | Multi-part slash draw | Broadcast waves stay anchored while the diagonal off slash draws through the center. |
| 1099 | Radio Receiver | `RadioReceiverIcon` | Multi-part indicator pulse | The receiver chassis stays grounded while the status LED pulses cleanly in place. |
| 1100 | Radio Tower | `RadioTowerIcon` | Multi-part concentric signal wave | Tower stays grounded while inner and outer signal arcs radiate outward in staggered pulses. |
| 1101 | Radius | `RadiusIcon` | Multi-part arm sweep | The radius line draws outward from the center point toward the perimeter dot. |
| 1102 | Rainbow | `RainbowIcon` | Multi-part concentric arc draw | All three rainbow arcs draw sequentially from the innermost arch outward. |
| 1103 | Rat | `RatIcon` | Mechanical Axle | Body shifts forward with playful -8° tilt. |
| 1104 | Ratio | `RatioIcon` | Multi-part opposing frame pulse | Vertical and horizontal rectangles subtly breathe in alternating sequence around the center. |
| 1105 | Receipt | `ReceiptIcon` | Directional Gesture | Receipt feeds downward slightly |
| 1106 | Receipt Cent | `ReceiptCentIcon` | Multi-part currency symbol draw | Scalloped receipt stays anchored while the cent emblem draws crisply inside. |
| 1107 | Receipt Indian Rupee | `ReceiptIndianRupeeIcon` | Multi-part currency symbol draw | Scalloped receipt stays anchored while the rupee bars and tail draw in sequence. |
| 1108 | Receipt Russian Ruble | `ReceiptRussianRubleIcon` | Multi-part currency symbol draw | Scalloped receipt stays anchored while the ruble symbol and crossbar draw cleanly. |
| 1109 | Receipt Swiss Franc | `ReceiptSwissFrancIcon` | Part Split · Draw | Receipt drops 1.5px as franc symbol draws. |
| 1110 | Receipt Text | `ReceiptTextIcon` | Multi-part line print-out | Scalloped receipt stays anchored while the three text lines print down in sequence. |
| 1111 | Receipt Turkish Lira | `ReceiptTurkishLiraIcon` | Multi-part currency symbol draw | Scalloped receipt stays anchored while the Turkish lira stem and slash draw cleanly. |
| 1112 | Rectangle Ellipsis | `RectangleEllipsisIcon` | Multi-part staggered dots | The outer pill frame stays steady while the three ellipsis dots hop in left-to-right sequence. |
| 1113 | Rectangle Goggles | `RectangleGogglesIcon` | Single-path headset settle | The goggles frame tilts softly forward as if sliding into position. |
| 1114 | Rectangle Horizontal | `RectangleHorizontalIcon` | Single-path horizontal expand | The rectangle breathes slightly wider around its center. |
| 1115 | Rectangle Vertical | `RectangleVerticalIcon` | Single-path vertical expand | The vertical rectangle breathes slightly taller around its center. |
| 1116 | Recycle | `RecycleIcon` | Symmetric 120° rotational detent | The three chasing arrows rotate together through one smooth 120° mechanical detent. |
| 1117 | Redo | `RedoIcon` | Multi-part locked arc trace | The redo arc traces forward into its locked arrowhead without detaching the vertex. |
| 1118 | Redo | `Redo2Icon` | Mechanical Axle | Advances clockwise around the arc center |
| 1119 | Refresh | `RefreshIcon` | Mechanical Axle | Partial mechanical detent turn |
| 1120 | Refresh Ccw | `RefreshCcwIcon` | Mechanical counter-clockwise detent | Both chasing arcs and arrowheads turn together through one crisp -120° CCW detent. |
| 1121 | Refresh Cw Off | `RefreshCwOffIcon` | Multi-part slash draw | Broken refresh arcs stay anchored while the diagonal off slash draws decisively across. |
| 1122 | Refrigerator | `RefrigeratorIcon` | Multi-part handle pull | Fridge cabinet anchors while the door handle pulls gently outward and settles back. |
| 1123 | Regex | `RegexIcon` | Multi-part asterisk turn + box pop | The asterisk rotates smoothly by one 60° detent while the matched token box pulses. |
| 1124 | Remove Formatting | `RemoveFormattingIcon` | Compound badge X draw | Italic T stays anchored while the clear-formatting X strokes draw in sequence. |
| 1125 | Repeat | `RepeatIcon` | Part Split | Upper and lower cycle arrows advance in unison. |
| 1126 | Repeat 1 | `Repeat1Icon` | Multi-part loop draw + numeral pop | Top and bottom loop tracks trace around while the center numeral 1 pulses clearly. |
| 1127 | Repeat 2 | `Repeat2Icon` | Multi-part vertical loop trace | Both vertical repeat arcs trace cleanly toward their respective arrowheads. |
| 1128 | Repeat Off | `RepeatOffIcon` | Multi-part slash draw | Broken repeat tracks stay anchored while the diagonal off slash draws across them. |
| 1129 | Replace | `ReplaceIcon` | Directional Gesture | Arrow drops 2px toward target square below. |
| 1130 | Replace All | `ReplaceAllIcon` | Multi-part transfer arrow draw | Target squares anchor while the curved replacement arrow traces downward into the selection. |
| 1131 | Reply | `ReplyIcon` | Directional Gesture | Arrow glides left and settles back |
| 1132 | Reply All | `ReplyAllIcon` | Multi-part directional nudge | Both chevrons nudge left together in causal stagger as the reply tail tracks cleanly. |
| 1133 | Rewind | `RewindIcon` | Part Split | Staggered dual triangles sweep backward. |
| 1134 | Ribbon | `RibbonIcon` | Multi-part knot sway | The awareness ribbon sways softly from its top loop around (12, 7). |
| 1135 | Road | `RoadIcon` | Multi-part scrolling lane dashes | Road edges anchor while the three center lane dashes pulse forward in perspective. |
| 1136 | Robot Arm | `RobotArmIcon` | Multi-part articulated arm pivot | Base and lower column anchor while the upper arm and claw articulate around the joint. |
| 1137 | Robot Vacuum | `RobotVacuumIcon` | Multi-part glide + indicator pulse | The round vacuum glides slightly forward while its sensor LED pulses softly. |
| 1138 | Rocket | `RocketIcon` | Semantic launch + exhaust flicker | Rocket accelerates smoothly along its diagonal nose vector while the flame tongue pulses. |
| 1139 | Rocking Chair | `RockingChairIcon` | Mechanical Axle | Chair rocks smoothly along base pivot (12,20). |
| 1140 | Roller Coaster | `RollerCoasterIcon` | Multi-part track wave trace | Support pillars stay grounded while the undulating coaster track draws smoothly left to right. |
| 1141 | Rose | `RoseIcon` | Multi-part bloom sway | Stem anchors at the bottom while the rose bloom sways gently with a subtle petal pulse. |
| 1142 | Rotate 3d | `Rotate3dIcon` | Multi-part orbital trace | Both 3D axis ellipses trace cleanly in sequence leading into the locked arrowhead. |
| 1143 | Rotate CCW | `RotateCcwIcon` | Mechanical Axle | Partial counter-clockwise detent around center axle |
| 1144 | Rotate Ccw Clock | `RotateCcwClockIcon` | Multi-part history arc trace | Clock hands stay upright while the CCW arc traces cleanly into its locked arrowhead. |
| 1145 | Rotate CW | `RotateCwIcon` | Mechanical Axle | Partial clockwise detent around center axle |
| 1146 | Rotate Cw Clock | `RotateCwClockIcon` | Multi-part history arc trace | The CW clock arc traces forward into its locked arrowhead while the hand ticks ahead. |
| 1147 | Rotate CW Fading Clock | `RotateCwFadingClockIcon` | Part Split · Hinge / Axle | Arc rotates 45° CW as hands advance 90°. |
| 1148 | Route | `RouteIcon` | Part Split | Destination marker focuses while origin relaxes |
| 1149 | Route Off | `RouteOffIcon` | Multi-part slash draw | Origin and destination nodes anchor while the cancellation slash draws across the broken route. |
| 1150 | Router | `RouterIcon` | Multi-part wireless signal pulse | Router chassis stays grounded while the two wifi wave arcs radiate outward in stagger. |
| 1151 | Rows 2 | `Rows2Icon` | Directional Gesture | Center horizontal split slides down to resize rows |
| 1152 | Rows 3 | `Rows3Icon` | Part Split | Row dividers expand symmetrically by ±1.6px. |
| 1153 | Rows 4 | `Rows4Icon` | Multi-part staggered divider draw | Outer frame stays anchored while the three horizontal row dividers draw top to bottom. |
| 1154 | RSS | `RssIcon` | Part Split | Feed arcs pulse outward from anchor dot |
| 1155 | Rugby Ball | `RugbyBallIcon` | Physical spin wobble | The ball rotates subtly around its center as if spiralling in play. |
| 1156 | Ruler | `RulerIcon` | Physical ruler tilt | The diagonal ruler tilts cleanly around its center as if aligning a measurement. |
| 1157 | Russian Ruble | `RussianRubleIcon` | Multi-part currency draw | The ruble stem and loop draw smoothly before the lower horizontal bar draws across. |
| 1158 | Sailboat | `SailboatIcon` | Multi-part sailing rock + glide | The boat glides softly rightward while rocking gently on the waterline. |
| 1159 | Salad | `SaladIcon` | Multi-part toss lift | The bowl stays grounded while the leafy greens lift gently upward as if being tossed. |
| 1160 | Sandwich | `SandwichIcon` | Directional Gesture | Top bun lifts -2.2px above grounded layers. |
| 1161 | Satellite | `SatelliteIcon` | Multi-part orbit + beam pulse | The satellite drifts slightly up-right while its bottom-left signal arc pulses. |
| 1162 | Satellite Dish | `SatelliteDishIcon` | Multi-part concentric signal pulse | The dish stays grounded while inner and outer signal arcs radiate upward-right in stagger. |
| 1163 | Saudi Riyal | `SaudiRiyalIcon` | Multi-part currency stroke draw | Vertical stems anchor while the diagonal strokes draw cleanly across them. |
| 1164 | Save | `SaveIcon` | Part Split · Draw | Metal shutter slides slightly into latched rest. |
| 1165 | Save All | `SaveAllIcon` | Multi-part stacked disk shift | The back floppy stays anchored while the front disk settles down slightly. |
| 1166 | Save Off | `SaveOffIcon` | Multi-part slash draw | Disk silhouette stays anchored while the cancellation slash draws diagonally across. |
| 1167 | Save Pen | `SavePenIcon` | Compound corner pen nibble | Floppy disk stays anchored while the corner pen rocks subtly around its nib at (13, 21). |
| 1168 | Scale | `ScaleIcon` | Multi-part balance beam tip | The central pillar anchors while the balance beam and hanging pans tip gently left-right. |
| 1169 | Scale 3d | `Scale3dIcon` | Multi-part axis expand | The corner handle pulses softly as the diagonal scaling axis draws outward. |
| 1170 | Scaling | `ScalingIcon` | Multi-part expand arrow | The outer frame stays anchored while the diagonal resize arrow glides up-right. |
| 1171 | Scan | `ScanIcon` | Part Split | Corner brackets tighten inward to lock |
| 1172 | Scan Face | `ScanFaceIcon` | Multi-part Biometric | Viewfinder corners stay anchored while both eyes blink vertically and the smile traces cleanly left-to-right. |
| 1173 | Scan Search | `ScanSearchIcon` | Multi-part Inspect | Viewfinder corners stay fixed while the inner magnifying glass glides in a calm inspection sweep with its handle attached. |
| 1174 | Scan Text | `ScanTextIcon` | Multi-part OCR | Viewfinder corners stay fixed while the three text lines scan left-to-right in a crisp top-to-bottom cascade. |
| 1175 | School | `SchoolIcon` | Multi-part Reveal | School walls stay grounded while the roof peaks gently, the clock circle pulses, and the doorway reveals upward. |
| 1176 | Scissors | `ScissorsIcon` | Part Split · Hinge / Axle | Blades snip around screw |
| 1177 | Scooter | `ScooterIcon` | Part Split · Hinge / Axle | Scooter glides 2.2px forward as wheels spin 90°. |
| 1178 | Scratch Blocks | `ScratchBlocksIcon` | Multi-part Snap | Stacked block silhouette gives a crisp vertical settle while the interlocking notch seam traces left-to-right. |
| 1179 | Screw | `ScrewIcon` | Multi-part Mechanical | Screw drives diagonally down-left into its seat while the thread lines ripple sequentially along the shaft. |
| 1180 | Screwdriver | `ScrewdriverIcon` | Mechanical Tilt | Screwdriver rocks with a decisive torque turn around its mid-shaft pivot and settles cleanly back to rest. |
| 1181 | Scroll | `ScrollIcon` | Multi-part Unroll | Parchment body stays anchored while the back sheet unfurls slightly downward and traces into view. |
| 1182 | Scroll Text | `ScrollTextIcon` | Part Split · Draw | Scroll lines draw cleanly left-to-right. |
| 1183 | Search | `SearchIcon` | Mechanical Axle | Lens makes inspection sweep |
| 1184 | Search Exclamation Point | `SearchExclamationPointIcon` | Multi-part Alert | Magnifying glass pulses subtly while the exclamation stem draws down and the dot taps cleanly into place. |
| 1185 | Search Slash | `SearchSlashIcon` | Multi-part Draw | Magnifying glass stays grounded while the diagonal slash draws cleanly across the lens. |
| 1186 | Section | `SectionIcon` | Part Split | Interlocked S-curves part gently by ±1.4px. |
| 1187 | Send | `SendIcon` | Transfer / Mask | Plane glides out, re-enters |
| 1188 | Send Horizontal | `SendHorizontalIcon` | Launch & Settle | Paper plane glides forward along its nose axis with a smooth soft settle back to rest. |
| 1189 | Send To Back | `SendToBackIcon` | Multi-part Depth | Front corner squares hold steady while the center frame slips diagonally down-right behind them and settles back. |
| 1190 | Separator Horizontal | `SeparatorHorizontalIcon` | Multi-part Expand | Center divider stays locked while top and bottom chevrons glide smoothly outward apart and settle back. |
| 1191 | Separator Vertical | `SeparatorVerticalIcon` | Multi-part Expand | Center vertical rule stays anchored while left and right chevrons glide cleanly outward apart and return. |
| 1192 | Server | `ServerIcon` | Part Split | Rack units separate slightly to breathe. |
| 1193 | Server Cog | `ServerCogIcon` | Multi-part Mechanical | Upper and lower server racks stay grounded with blinking status LEDs while the central cog rotates a crisp 45° detent. |
| 1194 | Server Crash | `ServerCrashIcon` | Multi-part Alert | Server racks hold steady as the status LEDs pulse and the central fault bolt draws top-to-bottom. |
| 1195 | Server Nas | `ServerNasIcon` | Multi-part Activity | NAS enclosure stays anchored while the three drive bays pulse sequentially left-to-right and the LEDs blink softly. |
| 1196 | Server Off | `ServerOffIcon` | Draw & Trace | Diagonal slash draws across anchored chassis. |
| 1197 | Settings | `SettingsIcon` | Mechanical Axle | Gear rotates one 45° detent |
| 1198 | Settings 2 | `Settings2Icon` | Multi-part Slide | Both slider knobs slide smoothly in opposite directions along their rails and settle back to rest. |
| 1199 | Shapes | `ShapesIcon` | Multi-part Playful | Triangle, square, and circle each give a crisp staggered scale-and-settle pop around their own geometric centers. |
| 1200 | Share | `ShareIcon` | Transfer / Mask | Arrow departs upward |
| 1201 | Share 2 | `Share2Icon` | Multi-part Signal | Source node pulses while both connecting branches draw outward toward the upper and lower destination nodes. |
| 1202 | Sheet | `SheetIcon` | Multi-part Grid | Outer sheet frame holds anchored while row and column dividers trace crisply into place in sequence. |
| 1203 | Shell | `ShellIcon` | Organic Spiral | Nautilus spiral traces smoothly outward along its chamber curve with a restrained center-anchored breathing pulse. |
| 1204 | Shelving Unit | `ShelvingUnitIcon` | Multi-part Reveal | Frame uprights and shelves stay fixed while both stored boxes pop softly onto their shelves in sequence. |
| 1205 | Shield | `ShieldIcon` | Directional Gesture | Grounded protective pulse |
| 1206 | Shield alert | `ShieldAlertIcon` | Directional Gesture | Exclamation dips subtly inside shield |
| 1207 | Shield Ban | `ShieldBanIcon` | Multi-part Draw | Shield frame pulses subtly while the diagonal ban slash traces cleanly across its face. |
| 1208 | Shield Cog | `ShieldCogIcon` | Multi-part Mechanical | Shield stays grounded while the interior cog rotates a smooth 45° detent around its exact axle (12.08, 11.7). |
| 1209 | Shield Ellipsis | `ShieldEllipsisIcon` | Multi-part Activity | Shield holds steady while the three interior dots bounce gently left-to-right in a crisp typing wave. |
| 1210 | Shield Half | `ShieldHalfIcon` | Multi-part Draw | Shield gives a calm protective pulse while the vertical centerline draws cleanly from tip to crown. |
| 1211 | Shield House | `ShieldHouseIcon` | Multi-part Badge | Shield stays anchored while the corner house badge pops subtly in place and its doorway reveals upward. |
| 1212 | Shield Keyhole | `ShieldKeyholeIcon` | Multi-part Latch | Shield stays anchored while the keyhole circle gives a crisp latch emphasis and the slot traces downward. |
| 1213 | Shield Off | `ShieldOffIcon` | Multi-part Draw | Split shield halves stay anchored while the diagonal slash traces cleanly from top-left to bottom-right. |
| 1214 | Shield Question Mark | `ShieldQuestionMarkIcon` | Multi-part Alert | Shield stays anchored while the question curve draws and the dot gives a crisp inquisitive pop. |
| 1215 | Ship | `ShipIcon` | Part Split · Hinge / Axle | Hull rocks gently over drifting wave line. |
| 1216 | Ship Cargo | `ShipCargoIcon` | Multi-part Buoyant | Cargo hull rocks gently on the waterline while the wave line glides calmly horizontally beneath it. |
| 1217 | Ship Wheel | `ShipWheelIcon` | Mechanical Turn | Ship wheel turns a crisp 45° helm detent around its center axle and settles smoothly back to rest. |
| 1218 | Shirt | `ShirtIcon` | Restrained Pulse | Shirt silhouette lifts subtly off the hanger and settles gently back into rest with a soft collar-centered pulse. |
| 1219 | Shovel | `ShovelIcon` | Mechanical Dig | Shovel dips diagonally down-left in a digging thrust and lifts smoothly back to its resting angle. |
| 1220 | Shower Head | `ShowerHeadIcon` | Directional Gesture | Droplets travel along spray vector with soft fade. |
| 1221 | Shredder | `ShredderIcon` | Multi-part Feed | Feed bar stays anchored while the document feeds slightly down and the shredded paper strips stagger downward beneath it. |
| 1222 | Shrimp | `ShrimpIcon` | Organic Sway | Shrimp arches gently with a quick aquatic rock around its body center while its eye dot stays crisp. |
| 1223 | Shrimp Off | `ShrimpOffIcon` | Multi-part Draw | Shrimp silhouette stays anchored while the diagonal slash draws cleanly across the icon. |
| 1224 | Shrink | `ShrinkIcon` | Part Split | All four corner arrows pinch inward toward center |
| 1225 | Shrub | `ShrubIcon` | Organic Sway | Trunk remains grounded at its root while the leafy crown sways gently in a calm breeze. |
| 1226 | Shuffle | `ShuffleIcon` | Part Split | Crossing tracks shift while arrowheads advance. |
| 1227 | Shuttlecock | `ShuttlecockIcon` | Launch & Settle | Shuttlecock arcs lightly upward-right along its feather tail and settles smoothly back into rest. |
| 1228 | Sidebar | `SidebarIcon` | Part Split | Divider shifts open as the chevron leads right |
| 1229 | Sigma | `SigmaIcon` | Stroke Draw | Sigma glyph traces cleanly along its angular contour from top-right through the center vertex to the base. |
| 1230 | Signal | `SignalIcon` | Multi-part Signal | All five signal bars rise sequentially left-to-right from the exact baseline y=20. |
| 1231 | Signal High | `SignalHighIcon` | Part Split | Bars rise sequentially from baseline y=20. |
| 1232 | Signal Low | `SignalLowIcon` | Multi-part Signal | Base dot pulses first followed by the low signal bar rising cleanly from the baseline y=20. |
| 1233 | Signal Medium | `SignalMediumIcon` | Multi-part Signal | Dot and both signal bars rise sequentially left-to-right from the baseline y=20. |
| 1234 | Signal Zero | `SignalZeroIcon` | Restrained Pulse | Single signal dot blinks softly and pulses once in place to indicate searching. |
| 1235 | Signature | `SignatureIcon` | Multi-part Draw | Baseline stays anchored while the cursive signature stroke writes smoothly across the page. |
| 1236 | Signpost | `SignpostIcon` | Mechanical Axle | Sign plank tilts subtly around its center mount |
| 1237 | Signpost Big | `SignpostBigIcon` | Multi-part Signal | Post and base stay grounded while the left and right directional boards nudge cleanly outward in sequence. |
| 1238 | Siren | `SirenIcon` | Multi-part Alert | Beacon dome stays grounded while all five surrounding light rays flash outward in a crisp radial pulse. |
| 1239 | Siren Off | `SirenOffIcon` | Multi-part Draw | Split siren dome and rays hold steady while the diagonal slash draws cleanly across the beacon. |
| 1240 | Skip Back | `SkipBackIcon` | Part Split | Triangle retreats toward start bar and settles. |
| 1241 | Skull | `SkullIcon` | Multi-part Character | Skull tilts gently while both eye sockets blink softly in sync around their own centers. |
| 1242 | Slash | `SlashIcon` | Stroke Draw | Diagonal slash stroke draws cleanly from upper-right to lower-left. |
| 1243 | Slice | `SliceIcon` | Mechanical Tilt | Pizza knife rocks downward in a smooth slicing gesture around its handle pivot and settles back. |
| 1244 | Sliders | `SlidersIcon` | Compound Badge | Knobs slide on split rails |
| 1245 | Sliders Vertical | `SlidersVerticalIcon` | Part Split | Calibrated vertical rails |
| 1246 | Smartphone | `SmartphoneIcon` | Multi-part Haptic | Phone gives a crisp subtle haptic tilt while the home indicator dot pulses softly. |
| 1247 | Smartphone Charging | `SmartphoneChargingIcon` | Multi-part Signal | Phone frame stays grounded while the lightning bolt draws top-to-bottom with a subtle charge pulse. |
| 1248 | Smartphone Nfc | `SmartphoneNfcIcon` | Multi-part Signal | Phone body stays anchored while the three NFC wave arcs ripple outward left-to-right. |
| 1249 | Smile | `SmileIcon` | Part Split | Eyes blink calmly as smile lifts |
| 1250 | Snail | `SnailIcon` | Part Split · Hinge / Axle | Snail slides forward 2px with turning shell. |
| 1251 | Snowflake | `SnowflakeIcon` | Mechanical Axle | Six-fold symmetry turn |
| 1252 | Sofa | `SofaIcon` | Multi-part Settle | Sofa legs and frame stay grounded while the backrest cushions give a soft, plush vertical settle. |
| 1253 | Solar Panel | `SolarPanelIcon` | Multi-part Signal | Solar array stays grounded while the corner sun and rays pulse softly with clean energy. |
| 1254 | Sort Asc | `SortAscIcon` | Part Split | Arrow lifts, bars fan |
| 1255 | Sort Desc | `SortDescIcon` | Part Split | Arrow lowers, bars fan |
| 1256 | Soup | `SoupIcon` | Multi-part Ambient | Bowl and base stay grounded while the three steam wisps rise softly in a staggered curl. |
| 1257 | Space | `SpaceIcon` | Restrained Pulse | Spacebar bracket gently compresses horizontally then widens back to rest. |
| 1258 | Spade | `SpadeIcon` | Restrained Pulse | Stem stays anchored while the spade leaf gives a crisp card-suit pulse around its center. |
| 1259 | Sparkle | `SparkleIcon` | Mechanical Axle | Star turns 45° detent and brightens to 1.1x. |
| 1260 | Sparkles | `SparklesIcon` | Part Split · Hinge / Axle | Staggered gentle glimmer |
| 1261 | Speaker | `SpeakerIcon` | Directional Gesture | Woofer cone pulses once around its center. |
| 1262 | Speech | `SpeechIcon` | Multi-part Signal | Speaking profile stays anchored while both sound wave arcs ripple outward left-to-right. |
| 1263 | Spell Check 2 | `SpellCheck2Icon` | Multi-part Draw | Letter A stays anchored while the wavy underline traces cleanly left-to-right beneath it. |
| 1264 | Spline | `SplineIcon` | Multi-part Draw | Anchor endpoints pulse cleanly while the connecting spline curve traces smoothly between them. |
| 1265 | Spline Pointer | `SplinePointerIcon` | Multi-part Cursor | Spline curve and nodes stay anchored while the pointer nudges cleanly toward the curve. |
| 1266 | Split | `SplitIcon` | Part Split | Upper branch heads diverge outward from the stem |
| 1267 | Spool | `SpoolIcon` | Multi-part Draw | Spool body holds steady while both wrapped thread loops trace cleanly in sequence. |
| 1268 | Sport Shoe | `SportShoeIcon` | Stride Glide | Shoe rocks forward onto its toe box in a light running stride and settles smoothly back to flat. |
| 1269 | Spotlight | `SpotlightIcon` | Part Split · Draw | Fixture tilts -10° as light rays draw outward. |
| 1270 | Spray Can | `SprayCanIcon` | Multi-part Mist | Spray can stays grounded while the mist dots drift outward-left in a staggered puff. |
| 1271 | Sprout | `SproutIcon` | Organic Sway | Soil line stays grounded while both leaves unfurl gently from their stem base. |
| 1272 | Square Activity | `SquareActivityIcon` | Multi-part Signal | Outer frame stays anchored while the heartbeat pulse line traces cleanly left-to-right. |
| 1273 | Square Axis Dashed Horizontal | `SquareAxisDashedHorizontalIcon` | Multi-part Axis | Top and bottom brackets stay anchored while the dashed horizontal centerline ripples left-to-right. |
| 1274 | Square Axis Dashed Vertical | `SquareAxisDashedVerticalIcon` | Multi-part Axis | Left and right brackets stay anchored while the dashed vertical centerline ripples top-to-bottom. |
| 1275 | Square Axis Horizontal | `SquareAxisHorizontalIcon` | Part Split | Brackets separate ±1.4px while center axis tightens |
| 1276 | Square Axis Vertical | `SquareAxisVerticalIcon` | Multi-part Axis | Left and right brackets stay anchored while the solid vertical axis draws cleanly top-to-bottom. |
| 1277 | Square Bottom Dashed Scissors | `SquareBottomDashedScissorsIcon` | Multi-part Mechanical | Square frame holds steady while both interior scissor blades perform a crisp snip around their crossing point. |
| 1278 | Square Dashed | `SquareDashedIcon` | Mechanical Axle | Dashed square turns one crisp 90° detent |
| 1279 | Square Dashed Bottom | `SquareDashedBottomIcon` | Multi-part Signal | Frame stays anchored while both bottom dashes pulse softly left-to-right. |
| 1280 | Square Dashed Kanban | `SquareDashedKanbanIcon` | Multi-part Data | Dashed frame stays anchored while all three kanban columns draw cleanly downward in sequence. |
| 1281 | Square Dashed Search | `SquareDashedSearchIcon` | Multi-part Inspect | Dashed frame stays anchored while the corner magnifying glass makes a small calm inspection sweep. |
| 1282 | Square Dashed Text | `SquareDashedTextIcon` | Multi-part Draw | Dashed frame stays anchored while the three interior text lines scan sequentially left-to-right. |
| 1283 | Square Dashed Top Solid | `SquareDashedTopSolidIcon` | Directional Gesture | Dashed sides settle 1.5px down from solid top edge |
| 1284 | Square Dimensions | `SquareDimensionsIcon` | Multi-part Expand | Square frame stays anchored while both interior corner brackets pulse softly outward toward opposite corners. |
| 1285 | Square Divide | `SquareDivideIcon` | Multi-part Draw | Square frame stays anchored while the divide bar draws across center and both dots pulse gently outward. |
| 1286 | Square Equal | `SquareEqualIcon` | Multi-part Draw | Square frame stays anchored while both equal bars draw cleanly left-to-right in sequence. |
| 1287 | Square Exclamation Point | `SquareExclamationPointIcon` | Multi-part Alert | Square frame stays anchored while the exclamation stem draws down and the dot taps cleanly into place. |
| 1288 | Square Function | `SquareFunctionIcon` | Part Split | Function glyph lifts -1.4px as crossbar extends |
| 1289 | Square Kanban | `SquareKanbanIcon` | Multi-part Data | Square frame stays anchored while the three kanban columns draw cleanly downward in sequence. |
| 1290 | Square Letter A | `SquareLetterAIcon` | Multi-part Glyph | Square frame stays anchored while the letter A strokes draw cleanly in place. |
| 1291 | Square Letter B | `SquareLetterBIcon` | Multi-part Glyph | Square frame stays anchored while the letter B traces smoothly along its contour. |
| 1292 | Square Letter C | `SquareLetterCIcon` | Multi-part Glyph | Square frame stays anchored while the letter C arc draws smoothly around its curve. |
| 1293 | Square Letter D | `SquareLetterDIcon` | Multi-part Glyph | Square frame stays anchored while the letter D traces smoothly around its bowl and stem. |
| 1294 | Square Letter E | `SquareLetterEIcon` | Part Split | Letter E scales 1.1× with extending middle bar |
| 1295 | Square Letter F | `SquareLetterFIcon` | Multi-part Draw | Square frame stays anchored while the F stem and crossbar draw cleanly in sequence. |
| 1296 | Square Letter G | `SquareLetterGIcon` | Multi-part Draw | Square frame stays anchored while the letter G traces smoothly in place. |
| 1297 | Square Letter H | `SquareLetterHIcon` | Multi-part Draw | Square frame stays anchored while both H stems and crossbar draw in crisp sequence. |
| 1298 | Square Letter I | `SquareLetterIIcon` | Multi-part Draw | Square frame stays anchored while the letter I stem draws smoothly in place. |
| 1299 | Square Letter J | `SquareLetterJIcon` | Multi-part Draw | Square frame stays anchored while the letter J hook traces smoothly in place. |
| 1300 | Square Letter K | `SquareLetterKIcon` | Multi-part Draw | Square frame stays anchored while the K stem and diagonal arms draw sequentially. |
| 1301 | Square Letter L | `SquareLetterLIcon` | Multi-part Draw | Square frame stays anchored while the letter L traces smoothly in place. |
| 1302 | Square Letter M | `SquareLetterMIcon` | Directional Gesture | Letter M emphasizes cleanly at 1.1× scale |
| 1303 | Square Letter N | `SquareLetterNIcon` | Multi-part Draw | Square frame stays anchored while the letter N traces smoothly in one continuous stroke. |
| 1304 | Square Letter O | `SquareLetterOIcon` | Multi-part Pulse | Square frame stays anchored while the letter O gives a clean centered scale pulse. |
| 1305 | Square Letter P | `SquareLetterPIcon` | Multi-part Draw | Square frame stays anchored while the letter P traces smoothly in place. |
| 1306 | Square Letter P Off | `SquareLetterPOffIcon` | Multi-part Strike | Split square frame stays anchored while the diagonal slash draws cleanly across the letter P. |
| 1307 | Square Letter Q | `SquareLetterQIcon` | Multi-part Draw | Square frame stays anchored while the Q ring pulses softly and its tail draws outward. |
| 1308 | Square Letter R | `SquareLetterRIcon` | Multi-part Draw | Square frame stays anchored while the R bowl/stem and leg draw in crisp sequence. |
| 1309 | Square Letter S | `SquareLetterSIcon` | Multi-part Draw | Square frame stays anchored while the letter S curve traces smoothly in place. |
| 1310 | Square Letter T | `SquareLetterTIcon` | Part Split | Top crossbar settles 1.5px as stem compresses |
| 1311 | Square Letter U | `SquareLetterUIcon` | Multi-part Draw | Square frame stays anchored while the letter U curve traces smoothly in place. |
| 1312 | Square Letter V | `SquareLetterVIcon` | Multi-part Draw | Square frame stays anchored while the letter V traces cleanly in place. |
| 1313 | Square Letter W | `SquareLetterWIcon` | Multi-part Draw | Square frame stays anchored while the letter W traces cleanly in one stroke. |
| 1314 | Square Letter Y | `SquareLetterYIcon` | Multi-part Draw | Square frame stays anchored while the Y fork and stem draw in crisp sequence. |
| 1315 | Square Letter Z | `SquareLetterZIcon` | Multi-part Draw | Square frame stays anchored while the letter Z traces cleanly in one continuous stroke. |
| 1316 | Square Library | `SquareLibraryIcon` | Multi-part Books | Square frame stays anchored while the book spines lift slightly and the leaning book rocks gently. |
| 1317 | Square List | `SquareListIcon` | Part Split | Three list rows step right +1.5px in causal stagger |
| 1318 | Square Menu | `SquareMenuIcon` | Multi-part Ripple | Square frame stays anchored while the three menu bars ripple smoothly right in sequence. |
| 1319 | Square Off | `SquareOffIcon` | Multi-part Strike | Split square frame stays anchored while the diagonal slash draws cleanly across. |
| 1320 | Square Padding | `SquarePaddingIcon` | Multi-part Inset | Square frame stays anchored while all four padding guides pulse smoothly inward together. |
| 1321 | Square Padding Bottom | `SquarePaddingBottomIcon` | Multi-part Inset | Square frame stays anchored while the bottom padding guide nudges smoothly inward. |
| 1322 | Square Padding Horizontal | `SquarePaddingHorizontalIcon` | Multi-part Inset | Square frame stays anchored while left and right padding guides compress inward together. |
| 1323 | Square Padding Left | `SquarePaddingLeftIcon` | Directional Gesture | Left padding guide slides +2.6px inward |
| 1324 | Square Padding Right | `SquarePaddingRightIcon` | Multi-part Inset | Square frame stays anchored while the right padding guide nudges smoothly inward. |
| 1325 | Square Padding Top | `SquarePaddingTopIcon` | Multi-part Inset | Square frame stays anchored while the top padding guide nudges smoothly inward. |
| 1326 | Square Padding Vertical | `SquarePaddingVerticalIcon` | Multi-part Inset | Square frame stays anchored while top and bottom padding guides compress inward together. |
| 1327 | Square Pen | `SquarePenIcon` | Multi-part Write | Square frame stays anchored while the pen pivots gently from its nib as if signing. |
| 1328 | Square Pi | `SquarePiIcon` | Part Split · Hinge / Axle | Pi symbol scales 1.09× with subtle right-leg swing |
| 1329 | Square Pilcrow | `SquarePilcrowIcon` | Multi-part Draw | Square frame stays anchored while the pilcrow curve and stems draw in crisp sequence. |
| 1330 | Square Power | `SquarePowerIcon` | Multi-part Power | Square frame stays anchored while the power stem lifts subtly and the ring arc pulses. |
| 1331 | Square Radical | `SquareRadicalIcon` | Multi-part Draw | Square frame stays anchored while the radical waveform traces smoothly left to right. |
| 1332 | Square Scissors | `SquareScissorsIcon` | Part Split · Hinge / Axle | Blades snip ±13° around center hinge (12,12) |
| 1333 | Square Sigma | `SquareSigmaIcon` | Multi-part Draw | Square frame stays anchored while the sigma glyph draws crisply from top to bottom. |
| 1334 | Square Slash | `SquareSlashIcon` | Multi-part Draw | Square frame stays anchored while the diagonal slash draws cleanly across center. |
| 1335 | Square Stack | `SquareStackIcon` | Multi-part Layers | Front square stays anchored while the back layers fan softly up-left in sequence. |
| 1336 | Square Text | `SquareTextIcon` | Part Split | Three lines reflow width staggered from left margin |
| 1337 | Square Text Align Bottom Center | `SquareTextAlignBottomCenterIcon` | Multi-part Align | Square frame stays anchored while both bottom-centered lines expand lightly from center. |
| 1338 | Square Text Align Bottom Left | `SquareTextAlignBottomLeftIcon` | Multi-part Align | Square frame stays anchored while both lines breathe rightward from the left margin. |
| 1339 | Square Text Align Bottom Right | `SquareTextAlignBottomRightIcon` | Multi-part Align | Square frame stays anchored while both lines breathe leftward from the right margin. |
| 1340 | Square Text Align Middle Center | `SquareTextAlignMiddleCenterIcon` | Multi-part Align | Square frame stays anchored while both middle-centered lines expand lightly from center. |
| 1341 | Square Text Align Middle Left | `SquareTextAlignMiddleLeftIcon` | Multi-part Align | Square frame stays anchored while both lines breathe rightward from the left margin. |
| 1342 | Square Text Align Middle Right | `SquareTextAlignMiddleRightIcon` | Multi-part Align | Square frame stays anchored while both lines breathe leftward from the right margin. |
| 1343 | Square Text Align Top Center | `SquareTextAlignTopCenterIcon` | Multi-part Align | Square frame stays anchored while both top-centered lines expand lightly from center. |
| 1344 | Square Text Align Top Left | `SquareTextAlignTopLeftIcon` | Directional Gesture | Lines snap -1.4px toward top-left corner |
| 1345 | Square Text Align Top Right | `SquareTextAlignTopRightIcon` | Multi-part Align | Square frame stays anchored while both lines breathe leftward from the right margin. |
| 1346 | Squares Exclude | `SquaresExcludeIcon` | Multi-part Layers | Both overlapping square regions separate slightly along the diagonal and settle back. |
| 1347 | Squares Intersect | `SquaresIntersectIcon` | Multi-part Pulse | Dashed outer corners stay anchored while the central intersecting square pulses. |
| 1348 | Squares Subtract | `SquaresSubtractIcon` | Multi-part Pulse | Dashed subtracted region stays anchored while the remaining square nudges subtly up-left. |
| 1349 | Squares Unite | `SquaresUniteIcon` | Mechanical Axle | United shape scales 1.07× with 9° twist |
| 1350 | Squircle | `SquircleIcon` | Multi-part Draw | The squircle silhouette gives a restrained centered pulse around its midpoint. |
| 1351 | Squircle Dashed | `SquircleDashedIcon` | Multi-part Orbit | All eight squircle dashes rotate smoothly through a restrained detent around center. |
| 1352 | Squirrel | `SquirrelIcon` | Multi-part Character | The squirrel silhouette gives a lively gentle hop while its tail curls slightly. |
| 1353 | Stamp | `StampIcon` | Multi-part Press | The ink baseline stays anchored while the stamp handle and head press cleanly down and lift back. |
| 1354 | Star | `StarIcon` | Mechanical Axle | Radiant pulse and turn |
| 1355 | Star Half | `StarHalfIcon` | Multi-part Draw | The half star silhouette draws smoothly and settles around its vertical axis. |
| 1356 | Star Off | `StarOffIcon` | Multi-part Strike | Split star silhouette stays anchored while the diagonal slash draws cleanly across. |
| 1357 | Steering Wheel | `SteeringWheelIcon` | Multi-part Turn | The steering wheel turns smoothly into a corner and returns cleanly to center. |
| 1358 | Step Back | `StepBackIcon` | Multi-part Playback | The stop bar stays anchored while the back triangle steps decisively left and settles. |
| 1359 | Stethoscope | `StethoscopeIcon` | Multi-part Pulse | Headset and tubing stay anchored while the chestpiece pulses gently like a heartbeat. |
| 1360 | Sticker | `StickerIcon` | Multi-part Peel | Sticker face stays anchored while the folded corner peels softly and the smile brightens. |
| 1361 | Stone | `StoneIcon` | Multi-part Facet | Stone outline stays anchored while its internal crystal facets draw crisply in sequence. |
| 1362 | Store | `StoreIcon` | Directional Gesture | Awning settles smoothly over storefront |
| 1363 | Stretch Horizontal | `StretchHorizontalIcon` | Multi-part Stretch | Both horizontal bars widen softly from center with a slight opposing stagger. |
| 1364 | Stretch Vertical | `StretchVerticalIcon` | Multi-part Stretch | Both vertical bars stretch taller from center while parting subtly outward. |
| 1365 | Strikethrough | `StrikethroughIcon` | Multi-part Strike | The letter S stays anchored while the horizontal strike line draws cleanly left to right. |
| 1366 | Stroke Width | `StrokeWidthIcon` | Multi-part Scale | Top thin rule stays anchored while the medium and thick bars pulse taller in sequence. |
| 1367 | Subscript | `SubscriptIcon` | Multi-part Glyph | The X stays anchored while the subscript 2 settles subtly downward and draws back. |
| 1368 | Summary | `SummaryIcon` | Multi-part Draw | Frame stays anchored while summary bars draw in sequence and the bottom-right chevron nudges forward. |
| 1369 | Sun | `SunIcon` | Mechanical Axle | Rays half-step rotate |
| 1370 | Sun Dim | `SunDimIcon` | Multi-part Orbit | Sun core pulses lightly while its eight outer dots rotate smoothly through a 45° detent. |
| 1371 | Sun Medium | `SunMediumIcon` | Part Split · Hinge / Axle | Core scales 1.1× while rays turn 45° detent |
| 1372 | Sunrise | `SunriseIcon` | Multi-part Weather | Horizon stays anchored while the sun arc and rising arrow lift gently upward. |
| 1373 | Sunset | `SunsetIcon` | Multi-part Weather | Horizon stays anchored while the sun arc and falling arrow settle smoothly downward. |
| 1374 | Superscript | `SuperscriptIcon` | Multi-part Glyph | The X stays anchored while the superscript 2 lifts lightly upward and settles. |
| 1375 | Swiss Franc | `SwissFrancIcon` | Multi-part Draw | The F stem traces cleanly upward while both horizontal bars draw left to right in sequence. |
| 1376 | Sword | `SwordIcon` | Multi-part Swing | The sword pivots crisply from its hilt with a restrained slash and settles. |
| 1377 | Swords | `SwordsIcon` | Multi-part Clash | Both crossed blades pivot gently toward each other around their center crossing. |
| 1378 | Syringe | `SyringeIcon` | Multi-part Press | Barrel and needle stay anchored while the plunger rod presses cleanly inward along its diagonal axis. |
| 1379 | Table | `TableIcon` | Multi-part Grid | Table frame stays anchored while the center column and horizontal rows draw in sequence. |
| 1380 | Table 2 | `Table2Icon` | Multi-part Grid | Table frame stays anchored while the header row and column divider draw in sequence. |
| 1381 | Table Cells Split | `TableCellsSplitIcon` | Multi-part Grid | Table frame and rows stay anchored while the center split bar draws cleanly down the middle. |
| 1382 | Table Columns Split | `TableColumnsSplitIcon` | Part Split | Columns part ±1.5px around rising center seam |
| 1383 | Table Dictionary | `TableDictionaryIcon` | Multi-part Grid | Table frame stays anchored while the left key column and row dividers draw in sequence. |
| 1384 | Table Of Contents | `TableOfContentsIcon` | Multi-part Ripple | The three table-of-contents lines draw sequentially while their right-side dots pulse. |
| 1385 | Table Properties | `TablePropertiesIcon` | Multi-part Grid | Table frame stays anchored while the properties column and horizontal rows draw in sequence. |
| 1386 | Table Rows Split | `TableRowsSplitIcon` | Multi-part Split | Top and bottom row groups part slightly vertically while the center dashes pulse. |
| 1387 | Table Tennis | `TableTennisIcon` | Multi-part Swing | The paddle rocks softly from its handle while the ball bounces gently up and back. |
| 1388 | Tablet | `TabletIcon` | Multi-part Device | Tablet frame stays anchored while the home button indicator pulses softly. |
| 1389 | Tablets | `TabletsIcon` | Part Split · Hinge / Axle | Tablets counter-rotate ±20° around their centers |
| 1390 | Tag | `TagIcon` | Mechanical Axle | Tag swings once from punched hole pivot |
| 1391 | Tags | `TagsIcon` | Multi-part Layers | Front tag stays anchored while the rear tag edge peeks softly down-left. |
| 1392 | Tally 1 | `Tally1Icon` | Multi-part Draw | The single tally mark draws crisply from top to bottom. |
| 1393 | Tally 2 | `Tally2Icon` | Multi-part Draw | Both tally marks draw crisply top to bottom in left-to-right sequence. |
| 1394 | Tally 3 | `Tally3Icon` | Multi-part Draw | All three tally marks draw crisply top to bottom in left-to-right sequence. |
| 1395 | Tally 4 | `Tally4Icon` | Multi-part Draw | All four tally marks draw crisply top to bottom in left-to-right sequence. |
| 1396 | Tally 5 | `Tally5Icon` | Draw & Trace | Fifth diagonal slash draws across the four marks |
| 1397 | Tangent | `TangentIcon` | Multi-part Draw | Tangent points and curve stay anchored while the tangent line draws cleanly between nodes. |
| 1398 | Target | `TargetIcon` | Multi-part Pulse | Outer ring stays anchored while the middle ring and bullseye pulse softly in sequence. |
| 1399 | Telescope | `TelescopeIcon` | Multi-part Tilt | Tripod legs stay anchored while the telescope barrel pivots gently skyward around its mount. |
| 1400 | Tennis Ball | `TennisBallIcon` | Multi-part Spin | The tennis ball rotates through a restrained detent around center with a subtle bounce. |
| 1401 | Tent | `TentIcon` | Multi-part Draw | Ground line stays anchored while the tent poles draw upward and the entry flap reveals. |
| 1402 | Terminal | `TerminalIcon` | Part Split · Draw | Cursor draws left-to-right |
| 1403 | Test Tube | `TestTubeIcon` | Multi-part Tilt | The test tube tilts gently from its base as if swirling its liquid line. |
| 1404 | Test Tube Diagonal | `TestTubeDiagonalIcon` | Part Split · Hinge / Axle | Tube tilts -16° while liquid line stays level |
| 1405 | Test Tubes | `TestTubesIcon` | Multi-part Level | Both test tubes stay anchored while their liquid meniscus lines rise slightly out of phase. |
| 1406 | Text Align End | `TextAlignEndIcon` | Multi-part Align | All three right-aligned lines breathe smoothly inward from the right margin in sequence. |
| 1407 | Text Align Justify | `TextAlignJustifyIcon` | Multi-part Align | All three justified lines draw smoothly left to right with a crisp vertical stagger. |
| 1408 | Text Align Justify Center | `TextAlignJustifyCenterIcon` | Multi-part Align | Full lines stay crisp while the centered bottom line breathes from center. |
| 1409 | Text Align Justify End | `TextAlignJustifyEndIcon` | Multi-part Align | Lines breathe smoothly leftward from the right margin in top-to-bottom sequence. |
| 1410 | Text Align Justify Start | `TextAlignJustifyStartIcon` | Multi-part Align | Lines breathe smoothly rightward from the left margin in top-to-bottom sequence. |
| 1411 | Text Cursor | `TextCursorIcon` | Directional Gesture | I-beam cursor advances +2.2px right |
| 1412 | Text Cursor Input | `TextCursorInputIcon` | Multi-part Blink | Input box stays anchored while the text cursor bar blinks smoothly inside. |
| 1413 | Text Initial | `TextInitialIcon` | Multi-part Draw | The initial drop-cap A stays anchored while the adjacent text lines draw left to right. |
| 1414 | Text Pen | `TextPenIcon` | Multi-part Write | Text lines stay anchored while the pen pivots gently from its nib as if editing. |
| 1415 | Text Quote | `TextQuoteIcon` | Multi-part Draw | Quote bar draws downward while the indented text lines slide subtly right. |
| 1416 | Text Search | `TextSearchIcon` | Multi-part Inspect | Text lines stay anchored while the magnifier gives a calm inspection sweep. |
| 1417 | Text Wrap | `TextWrapIcon` | Multi-part Flow | Text lines stay anchored while the wrap loop traces cleanly into its left-pointing arrowhead. |
| 1418 | Theater | `TheaterIcon` | Multi-part Curtain | Stage and seats stay anchored while both theater curtains part slightly outward. |
| 1419 | Thermometer | `ThermometerIcon` | Directional Gesture | Subtle mercury rise |
| 1420 | Thumbs down | `ThumbsDownIcon` | Mechanical Axle | Downward tilt from wrist pivot |
| 1421 | Thumbs up | `ThumbsUpIcon` | Mechanical Axle | Upward affirmative tilt from wrist pivot |
| 1422 | Tic Tac Toe | `TicTacToeIcon` | Multi-part Game | Grid stays anchored while both X marks draw crisply and both O marks pulse gently. |
| 1423 | Ticket | `TicketIcon` | Multi-part Perforation | Ticket body stays anchored while the three perforation dashes pulse sequentially. |
| 1424 | Ticket Slash | `TicketSlashIcon` | Part Split · Draw | Ticket tilts -6° while center slash draws |
| 1425 | Tickets | `TicketsIcon` | layered-reveal | Back ticket stub fans up slightly from behind the anchored front ticket as perforations trace |
| 1426 | Timeline | `TimelineIcon` | stagger-reveal | Three timeline tags slide subtly rightward in top-to-bottom order as their bullet dots pulse |
| 1427 | Timer | `TimerIcon` | Part Split · Hinge / Axle | Crown press, hand tick |
| 1428 | Timer Off | `TimerOffIcon` | slash-draw | Timer body stays grounded while the diagonal slash draws cleanly across the face |
| 1429 | Timer Reset | `TimerResetIcon` | arc-trace | Circular reset arc traces with pathLength while locked to its arrowhead and the timer hand ticks back |
| 1430 | Toggle Left | `ToggleLeftIcon` | Directional Gesture | Knob slides right on rail |
| 1431 | Toggle Right | `ToggleRightIcon` | Directional Gesture | Knob slides left on rail |
| 1432 | Toilet | `ToiletIcon` | hinge-settle | Tank and seat contour stays grounded as the bowl silhouette gives a calm flush press response |
| 1433 | Tombstone | `TombstoneIcon` | Part Split | Inscription lines pulse cleanly inside stone arch |
| 1434 | Tool Case | `ToolCaseIcon` | mechanical-detent | Case stays grounded while the protruding gear rotates a crisp detent and the wrench tilts slightly |
| 1435 | Toolbox | `ToolboxIcon` | lift-anchor | Toolbox top handle lifts as the two latches press down briefly in sync |
| 1436 | Toothbrush | `ToothbrushIcon` | brush-sweep | Toothbrush sweeps back and forth once along its diagonal bristle axis |
| 1437 | Tornado | `TornadoIcon` | wave-shear | Stacked wind bands shear side-to-side with progressive phase offset from top funnel to tail |
| 1438 | Torus | `TorusIcon` | pulse-anchor | Outer ring stays centered while the inner torus opening breathes softly around its center |
| 1439 | Touchpad | `TouchpadIcon` | path-draw | Touchpad frame anchors as the divider rail and button split trace cleanly into place |
| 1440 | Touchpad Off | `TouchpadOffIcon` | Draw & Trace | Diagonal off slash draws across touchpad |
| 1441 | Towel Rack | `TowelRackIcon` | pendulum-sway | Horizontal wall bar stays fixed as the draped towel gently sways from the rail at y=3 |
| 1442 | Tower Control | `TowerControlIcon` | beacon-pulse | Control tower base and cab stay grounded while the roof antenna extends and pulses upward |
| 1443 | Toy Brick | `ToyBrickIcon` | stagger-pop | Brick base stays grounded as both top studs press down sequentially like clicking a brick into place |
| 1444 | Tractor | `TractorIcon` | directional-glide | Tractor body glides slightly forward with a gentle engine chug bounce over the anchored wheel axles |
| 1445 | Traffic Cone | `TrafficConeIcon` | path-draw | Cone body and base stay firmly grounded while both reflective stripes draw across in bottom-to-top sequence |
| 1446 | Trailer | `TrailerIcon` | directional-glide | Trailer glides smoothly rightward along its ground plane while maintaining wheel alignment |
| 1447 | Train Front | `TrainFrontIcon` | Part Split | Cab lifts -1.6px on rails as headlights brighten |
| 1448 | Train Front Tunnel | `TrainFrontTunnelIcon` | reveal-settle | Tunnel arch stays anchored while the approaching train emerges subtly forward from inside the tunnel |
| 1449 | Train High Speed | `TrainHighSpeedIcon` | directional-glide | High-speed bullet train glides briskly rightward along the anchored static rail at y=21 |
| 1450 | Train Track | `TrainTrackIcon` | stagger-draw | Both parallel rails stay fixed while the five wooden sleepers trace sequentially along the diagonal track |
| 1451 | Tram Front | `TramFrontIcon` | lift-anchor | Tram rails stay grounded as the cabin lifts slightly on its suspension and settles back cleanly |
| 1452 | Transgender | `TransgenderIcon` | pulse-anchor | Center circle pulses gently while all three radiating symbol arms draw outward in sync |
| 1453 | Trash | `TrashIcon` | Mechanical Axle | Lid pivots on left pin |
| 1454 | Trash Off | `TrashOffIcon` | slash-draw | Split trash silhouette remains grounded while the diagonal slash draws cleanly across |
| 1455 | Tree Deciduous | `TreeDeciduousIcon` | Mechanical Axle | Canopy sways -10° from trunk base (12,22) |
| 1456 | Tree Palm | `TreePalmIcon` | breeze-sway | Palm trunk stays rooted while the three fronds sway gently together in the breeze from the crown |
| 1457 | Tree Pine | `TreePineIcon` | breeze-sway | Trunk remains rooted at the base while the layered pine canopy sways softly from y=19 |
| 1458 | Trees | `TreesIcon` | breeze-sway | Both trunks stay anchored as the rounded tree and pine tree canopies sway in staggered breeze timing |
| 1459 | Trending Down | `TrendingDownIcon` | Part Split · Draw | Line draws, head drops |
| 1460 | Trending Up | `TrendingUpIcon` | Part Split · Draw | Line draws, head lifts |
| 1461 | Trending Up Down | `TrendingUpDownIcon` | path-draw | Both rising and falling trend lines trace smoothly into their locked arrowheads |
| 1462 | Triangle | `TriangleIcon` | path-draw | Triangle outline traces smoothly around its three vertices with pathLength |
| 1463 | Triangle Dashed | `TriangleDashedIcon` | dash-sequence | All nine dashed triangle perimeter segments pulse softly clockwise starting from the apex |
| 1464 | Triangle Exclamation Point | `TriangleExclamationPointIcon` | alert-pulse | Warning triangle stays grounded while the exclamation stem draws downward and its dot pops cleanly |
| 1465 | Triangle Right | `TriangleRightIcon` | Directional Gesture | Triangle glides +1.6px right and scales 1.06× |
| 1466 | Trophy | `TrophyIcon` | lift-anchor | Trophy base stays grounded while the cup and both handles lift triumphantly together |
| 1467 | Trowel | `TrowelIcon` | brush-sweep | Trowel rocks gently back and forth like spreading mortar from its handle grip |
| 1468 | Truck | `TruckIcon` | Part Split | Truck glides forward with cab dip |
| 1469 | Truck Electric | `TruckElectricIcon` | directional-glide | Electric truck rolls gently forward while the lightning bolt badge draws cleanly above the cab |
| 1470 | Tube Lotion | `TubeLotionIcon` | squeeze-pulse | Cap remains anchored at the base while the lotion tube compresses slightly horizontally and the wave line draws |
| 1471 | Turkish Lira | `TurkishLiraIcon` | path-draw | Lira stem and curve draw first followed by the two slanted cross-bars in quick top-to-bottom sequence |
| 1472 | Turntable | `TurntableIcon` | arm-sweep | Deck stays grounded while the tonearm pivots inward toward the spinning vinyl center spindle |
| 1473 | Turtle | `TurtleIcon` | directional-glide | Turtle steps forward slowly and evenly while its shell bobs gently with a calm stride |
| 1474 | Tv | `TvIcon` | Mechanical Axle | Rabbit-ear antenna tilts -14° from top mount |
| 1475 | Tv Minimal | `TvMinimalIcon` | lift-anchor | Bottom stand remains anchored while the flat screen lifts subtly and settles back |
| 1476 | Type | `TypeIcon` | Part Split | Top serif settle |
| 1477 | Type Outline | `TypeOutlineIcon` | path-draw | Outlined serif T perimeter traces smoothly with pathLength around its exact contour |
| 1478 | Umbrella | `UmbrellaIcon` | Mechanical Axle | Canopy breeze tilt |
| 1479 | Umbrella Off | `UmbrellaOffIcon` | slash-draw | Split umbrella silhouette stays anchored while the diagonal slash draws cleanly across |
| 1480 | Underline | `UnderlineIcon` | path-draw | Letter U stays anchored while the horizontal underline stroke draws left-to-right underneath |
| 1481 | Undo | `UndoIcon` | arc-trace | Undo arc traces back along its curve into the locked arrowhead at (3, 13) |
| 1482 | Undo | `Undo2Icon` | Mechanical Axle | Rewinds counter-clockwise around the arc center |
| 1483 | Ungroup | `UngroupIcon` | Part Split | Layers separate ±1.6px along diagonal axis |
| 1484 | University | `UniversityIcon` | lift-reveal | University facade stays grounded while the entrance arch draws cleanly and the clock circle pulses |
| 1485 | Unlink | `UnlinkIcon` | Part Split | Links part diagonally |
| 1486 | Unplug | `UnplugIcon` | pull-apart | Both halves of the diagonal plug pull apart slightly along their socket axis and reconnect smoothly |
| 1487 | Upload | `UploadIcon` | Transfer / Mask | Arrow launches, tray stays still |
| 1488 | Usb | `UsbIcon` | stagger-draw | USB trunk traces upward into its arrow tip as both branches draw and their terminal nodes pulse |
| 1489 | Usb C Port | `UsbCPortIcon` | path-draw | USB-C oval housing anchors while the center contact tongue draws outward cleanly |
| 1490 | User | `UserIcon` | Directional Gesture | Head nods gently above anchored shoulders |
| 1491 | User Cog | `UserCogIcon` | badge-detent | User silhouette anchors while the corner cog rotates one smooth 45° detent around its own axle (18, 15) |
| 1492 | User Exclamation Point | `UserExclamationPointIcon` | alert-pulse | User stays anchored while the side exclamation stem draws down and its dot pops cleanly |
| 1493 | User Pen | `UserPenIcon` | badge-tilt | User stays anchored while the corner pen rocks gently as if writing around its tip |
| 1494 | User Question Mark | `UserQuestionMarkIcon` | alert-pulse | User stays grounded while the question hook traces and its bottom dot pops cleanly |
| 1495 | User Round | `UserRoundIcon` | nod-settle | Shoulders arch stays grounded while the round head nods up subtly and settles back |
| 1496 | User Round Clock | `UserRoundClockIcon` | badge-tick | User and clock face stay grounded while the clock hand ticks smoothly clockwise around (17, 17) |
| 1497 | User Round Cog | `UserRoundCogIcon` | badge-detent | Round user anchors while the corner cog rotates one smooth 45° detent around its own axle (18, 18) |
| 1498 | User Round Exclamation Point | `UserRoundExclamationPointIcon` | alert-pulse | Round user stays grounded while the exclamation stem draws downward and its dot pops |
| 1499 | User Round Pen | `UserRoundPenIcon` | badge-tilt | Round user anchors while the corner pen rocks gently around its nib tip (13.6, 21.3) |
| 1500 | User Round Question Mark | `UserRoundQuestionMarkIcon` | alert-pulse | Round user stays grounded while the question hook draws and its dot pops cleanly |
| 1501 | User Round Search | `UserRoundSearchIcon` | badge-inspect | Round user stays anchored while the corner magnifying glass makes a calm inspection sweep |
| 1502 | User Round Stethoscope | `UserRoundStethoscopeIcon` | path-draw | User stays grounded while both stethoscope chest-piece tubing strokes draw down sequentially |
| 1503 | User Search | `UserSearchIcon` | badge-inspect | User stays grounded while the corner magnifying glass makes a calm inspection sweep |
| 1504 | Users | `UsersIcon` | Directional Gesture | Secondary silhouette peeks smoothly right |
| 1505 | Users Collaboration | `UsersCollaborationIcon` | arc-trace | Both user figures anchor while the two connecting collaboration arcs trace around them sequentially |
| 1506 | Users Round | `UsersRoundIcon` | stagger-pop | Primary user anchors while the secondary rear silhouette peeks slightly rightward and settles |
| 1507 | Users Round Collaboration | `UsersRoundCollaborationIcon` | arc-trace | Both round users stay anchored while the two curved collaboration arcs trace sequentially |
| 1508 | Utensils | `UtensilsIcon` | stagger-pop | Fork lifts softly on the left while the knife rises slightly on the right in causal stagger |
| 1509 | Utensils Crossed | `UtensilsCrossedIcon` | cross-tilt | Fork and knife pivot gently in opposite directions around their crossing point (12, 12) |
| 1510 | Utility Pole | `UtilityPoleIcon` | path-draw | Pole mast and crossarm anchor while the diagonal guy-wires draw cleanly downward and the insulators pulse |
| 1511 | Van | `VanIcon` | Directional Gesture | Van drives +2px forward along baseline |
| 1512 | Variable | `VariableIcon` | badge-draw | Both parentheses breathe outward subtly while the interior X draws cleanly in sequence |
| 1513 | Vault | `VaultIcon` | mechanical-detent | Vault door frame anchors while the central locking wheel and spokes rotate a crisp 45° detent around (12, 12) |
| 1514 | Vegan | `VeganIcon` | path-draw | V-stem draws cleanly as the sprouting leaf unfurls softly around its stem join (16, 8) |
| 1515 | Venetian Mask | `VenetianMaskIcon` | lift-anchor | Mask silhouette tilts playfully around its bridge while both eye openings blink subtly |
| 1516 | Venus | `VenusIcon` | Mechanical Axle | Symbol tilts -12° from bottom stem anchor |
| 1517 | Venus And Mars | `VenusAndMarsIcon` | pulse-anchor | Shared ring pulses gently while the Mars arrow and Venus cross trace outward in sync |
| 1518 | Vibrate | `VibrateIcon` | buzz-oscillate | Phone body oscillates horizontally once while both flanking vibration waves buzz outward |
| 1519 | Vibrate Off | `VibrateOffIcon` | slash-draw | Split phone and vibration lines stay anchored while the diagonal slash draws cleanly across |
| 1520 | Video | `VideoIcon` | Mechanical Axle | Lens cone nods slightly off grounded body. |
| 1521 | Video Off | `VideoOffIcon` | slash-draw | Split video camera body stays anchored while the diagonal slash draws across |
| 1522 | Videotape | `VideotapeIcon` | reel-spin | Cassette housing anchors while both tape reels pulse gently in sync and the bridge line traces |
| 1523 | View | `ViewIcon` | eye-blink | Corner brackets stay anchored while the eye outline and pupil compress vertically in one calm blink |
| 1524 | Virus | `VirusIcon` | mechanical-detent | Full virus body and radial spikes rotate one restrained 30° detent around its center axle (12, 12) |
| 1525 | Virus Off | `VirusOffIcon` | Part Split · Draw | Virus rotates 12° as diagonal slash draws |
| 1526 | Voicemail | `VoicemailIcon` | path-draw | Both voicemail tape reels pulse gently while the connecting bottom tape line traces left-to-right |
| 1527 | Volcano | `VolcanoIcon` | plume-rise | Volcano mountain anchors firmly as the three eruption plumes rise subtly above the crater |
| 1528 | Volleyball | `VolleyballIcon` | mechanical-detent | Volleyball sphere and curved panel seams rotate smoothly by a 36° detent around (12, 12) |
| 1529 | Volume | `VolumeIcon` | pulse-anchor | Speaker cone gives a single crisp acoustic thump scaling softly around its mouth (11, 12) |
| 1530 | Volume | `Volume2Icon` | Part Split | Waves ripple outward |
| 1531 | Volume Low | `Volume1Icon` | Directional Gesture | Acoustic arc expands gently from the cone. |
| 1532 | Volume Off | `VolumeOffIcon` | slash-draw | Split speaker cone and waves anchor while the diagonal mute slash draws cleanly across |
| 1533 | Vote | `VoteIcon` | badge-draw | Ballot box and slot stay firmly grounded while the interior checkmark draws cleanly left-to-right |
| 1534 | Wallet | `WalletIcon` | Directional Gesture | Clasp flap tucks inward cleanly |
| 1535 | Wallet Cards | `WalletCardsIcon` | reveal-settle | Wallet outer frame anchors as the top card divider lifts gently up like peeking at stacked cards |
| 1536 | Wallet Minimal | `WalletMinimalIcon` | Part Split | Body emphasizes 1.06× while clasp slides -1.8px |
| 1537 | Wallpaper | `WallpaperIcon` | path-draw | Monitor frame and stand stay grounded while the mountain ridge draws and the sun pulses gently |
| 1538 | Wand | `WandIcon` | sparkle-pop | Wand shaft stays anchored while the radiating magic rays burst subtly outward around (15, 9) |
| 1539 | Wardrobe | `WardrobeIcon` | reveal-settle | Wardrobe cabinet stays grounded while both door knobs nudge gently apart like cracking the doors |
| 1540 | Warehouse | `WarehouseIcon` | shutter-lift | Warehouse building anchors while both roll-up shutter door slats lift slightly in sequence |
| 1541 | Warehouse Waves | `WarehouseWavesIcon` | wave-drift | Warehouse roof anchors while the two water wave lines drift horizontally in opposing phase |
| 1542 | Washing Machine | `WashingMachineIcon` | mechanical-detent | Cabinet anchors while the circular drum water swirl turns one smooth 60° detent around (12, 13) |
| 1543 | Watch | `WatchIcon` | Mechanical Axle | Watch hands advance 45° detent around center |
| 1544 | Waves Horizontal | `WavesHorizontalIcon` | wave-drift | All three horizontal wave bands drift smoothly sideways in staggered alternating phase |
| 1545 | Waves Ladder | `WavesLadderIcon` | wave-drift | Pool ladder rails and rungs stay anchored as the water surface wave drifts smoothly horizontally |
| 1546 | Waves Vertical | `WavesVerticalIcon` | wave-drift | Three vertical wave columns rise and fall in staggered alternating vertical phase |
| 1547 | Waypoints | `WaypointsIcon` | stagger-draw | Four route nodes stay anchored while the three connecting path segments trace sequentially |
| 1548 | Webcam | `WebcamIcon` | pulse-anchor | Webcam housing and stand anchor firmly while the inner optical lens pulses subtly |
| 1549 | Webcam Off | `WebcamOffIcon` | Draw & Trace | Diagonal off slash draws across camera lens |
| 1550 | Webhook | `WebhookIcon` | stagger-draw | All three interlocking webhook loops trace cleanly in clockwise causal sequence |
| 1551 | Webhook Off | `WebhookOffIcon` | slash-draw | Split webhook paths anchor while the diagonal slash draws cleanly across |
| 1552 | Weight | `WeightIcon` | heavy-settle | Kettlebell body drops gently onto the floor with a subtle weighty settle while its ring follows |
| 1553 | Weight Tilde | `WeightTildeIcon` | path-draw | Weight body anchors while the approximate tilde wave traces smoothly across its face |
| 1554 | Wheat | `WheatIcon` | breeze-sway | Wheat stalk sways gently in the wind from its rooted base at (2, 22) |
| 1555 | Wheat Off | `WheatOffIcon` | slash-draw | Split wheat stalk anchors while the diagonal slash draws cleanly across |
| 1556 | Whistle | `WhistleIcon` | Compound Badge | Whistle tilts -14° as mouthpiece detent presses |
| 1557 | Whole Word | `WholeWordIcon` | path-draw | Both letters pulse subtly while the bottom word bracket draws cleanly left-to-right |
| 1558 | Wi-Fi | `WifiIcon` | Part Split | Waves radiate sequentially |
| 1559 | Wifi Cog | `WifiCogIcon` | badge-detent | Wi-Fi arcs stay grounded while the corner cog rotates one smooth 45° detent around its own axle (18, 18) |
| 1560 | Wifi High | `WifiHighIcon` | signal-ripple | Signal arcs ripple outward in bottom-to-top opacity sequence from the dot anchor |
| 1561 | Wifi Low | `WifiLowIcon` | signal-ripple | Origin dot pulses softly followed by the single low-strength signal arc rippling |
| 1562 | Wifi Off | `WifiOffIcon` | slash-draw | Split Wi-Fi signal arcs stay anchored while the diagonal slash draws cleanly across |
| 1563 | Wifi Pen | `WifiPenIcon` | badge-tilt | Wi-Fi arcs stay grounded while the corner pen rocks gently around its nib tip (13.6, 21.3) |
| 1564 | Wifi Sync | `WifiSyncIcon` | Compound Badge | Sync arrows turn 120° detent as outer arc breathes |
| 1565 | Wifi Zero | `WifiZeroIcon` | pulse-anchor | Single signal origin dot gives a calm searching pulse around (12, 20) |
| 1566 | Wind | `WindIcon` | Part Split · Draw | Sequential gust draw |
| 1567 | Wine | `WineIcon` | pendulum-sway | Wine glass base stays rooted as the glass tilts slightly like swirling wine and the liquid level shifts |
| 1568 | Wine Off | `WineOffIcon` | slash-draw | Split wine glass stays anchored while the diagonal slash draws cleanly across |
| 1569 | Workflow | `WorkflowIcon` | path-draw | Both workflow nodes anchor while the curved connector traces from source to target node |
| 1570 | Worm | `WormIcon` | directional-glide | Worm inches forward gently along its ground path with a subtle body undulation |
| 1571 | Wrench | `WrenchIcon` | Mechanical Axle | Jaw detent turn |
| 1572 | Wrench Off | `WrenchOffIcon` | Part Split · Draw | Wrench tilts -12° as diagonal slash draws |
| 1573 | Zap | `ZapIcon` | Directional Gesture | Energetic strike settle |
| 1574 | Zap Off | `ZapOffIcon` | slash-draw | Split lightning bolt stays anchored while the diagonal slash draws cleanly across |
| 1575 | Zodiac Aquarius | `ZodiacAquariusIcon` | wave-drift | Both zigzag water-bearer waves drift softly sideways in opposing alternating phase |
| 1576 | Zodiac Aries | `ZodiacAriesIcon` | path-draw | Both curved ram horns draw outward symmetrically from the center stem |
| 1577 | Zodiac Cancer | `ZodiacCancerIcon` | pulse-anchor | Both opposing crab arcs trace gently while their circular anchors pulse cleanly in sync |
| 1578 | Zodiac Capricorn | `ZodiacCapricornIcon` | path-draw | Capricorn stem traces smoothly followed by the sea-goat loop circle pulsing gently at (17, 17) |
| 1579 | Zodiac Gemini | `ZodiacGeminiIcon` | path-draw | Both curved caps stay anchored while the twin vertical pillars trace down sequentially |
| 1580 | Zodiac Leo | `ZodiacLeoIcon` | Part Split · Draw | Loop pulses 1.12× as crest arch draws cleanly |
| 1581 | Zodiac Libra | `ZodiacLibraIcon` | lift-anchor | Bottom horizon baseline stays grounded while the upper Libra scale arch lifts subtly and settles |
| 1582 | Zodiac Ophiuchus | `ZodiacOphiuchusIcon` | wave-drift | U-shaped carrier stays grounded while the serpent wave weaves gently horizontally across it |
| 1583 | Zodiac Pisces | `ZodiacPiscesIcon` | path-draw | Both curved fish arcs gently draw outward as the horizontal binding ribbon traces across the center |
| 1584 | Zodiac Sagittarius | `ZodiacSagittariusIcon` | directional-nudge | Diagonal archer arrow nudges forward toward the upper-right while locked to its arrowhead |
| 1585 | Zodiac Scorpio | `ZodiacScorpioIcon` | path-draw | Scorpio glyph arches trace left-to-right ending at the locked tail arrowhead at (22, 19) |
| 1586 | Zodiac Taurus | `ZodiacTaurusIcon` | pulse-anchor | Bull circle anchors gently while the curved horns lift slightly above and settle back cleanly |
| 1587 | Zodiac Virgo | `ZodiacVirgoIcon` | path-draw | Virgo M-arches and tucked tail ribbon trace smoothly in left-to-right calligraphic sequence |
| 1588 | Zoom In | `ZoomInIcon` | Directional Gesture | Lens expands subtly |
| 1589 | Zoom Out | `ZoomOutIcon` | Directional Gesture | Lens compresses subtly |

### Arrows (113 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | A Arrow Down | `AArrowDownIcon` | Compound Badge | Letter scales down while arrow dips 2.6px |
| 2 | A Arrow Up | `AArrowUpIcon` | Part Split · Typography Scale | The upward arrow glides up along its stem (-2.6px) and returns while the letter A scales up from its baseline (6.5, 16). |
| 3 | Archive Arrow Down | `ArchiveArrowDownIcon` | Transfer Glide | The archive walls stay anchored while the arrow deposits downward through the clipped interior and re-enters beneath the lid. |
| 4 | Archive Arrow Up | `ArchiveArrowUpIcon` | Transfer Glide | The archive walls remain anchored while the lid lifts slightly and the arrow exits upward through the clipped slot before returning from below. |
| 5 | Banknote Arrow Down | `BanknoteArrowDownIcon` | Transfer Glide | The banknote silhouette, emblem circle, and dots stay anchored while the bottom-right arrow glides down along its vector. |
| 6 | Banknote Arrow Up | `BanknoteArrowUpIcon` | Transfer Glide | The banknote silhouette, emblem circle, and dots stay anchored while the bottom-right arrow glides up along its vector. |
| 7 | Bow Arrow | `BowArrowIcon` | Part Split · Draw & Release | Bow limbs stay anchored while the arrow nocks back slightly and looses along its upper-right vector. |
| 8 | Calendar Arrow Down | `CalendarArrowDownIcon` | Directional Gesture | Badge arrow dips +2.4px |
| 9 | Calendar Arrow Left | `CalendarArrowLeftIcon` | Transfer Glide | The calendar body stays anchored while the top rings lift subtly and the bottom-left arrow glides left along its vector. |
| 10 | Calendar Arrow Right | `CalendarArrowRightIcon` | Transfer Glide | The calendar body stays anchored while the top rings lift subtly and the bottom-right arrow glides right along its vector. |
| 11 | Calendar Arrow Up | `CalendarArrowUpIcon` | Transfer Glide | The calendar body stays anchored while the top rings lift subtly and the corner arrow glides upward along its axis. |
| 12 | Calendar Chevrons Left | `CalendarChevronsLeftIcon` | Transfer Glide | The calendar frame stays stationary while the two bottom-left chevrons glide left in tight sequence. |
| 13 | Calendar Chevrons Right | `CalendarChevronsRightIcon` | Compound Badge | Chevrons advance +2.2px staggered |
| 14 | Circle Arrow Down | `CircleArrowDownIcon` | Transfer Glide | Outer ring stays stationary while the inner arrow glides +2.2px downward along its vector. |
| 15 | Circle Arrow Down Left Exit | `CircleArrowDownLeftExitIcon` | Transfer Glide | Outer 270-degree arc stays anchored while the arrow glides outward down-left through the opening. |
| 16 | Circle Arrow Down Right Exit | `CircleArrowDownRightExitIcon` | Transfer Glide | Outer 270-degree arc stays anchored while the arrow glides outward down-right through the opening. |
| 17 | Circle Arrow Left | `CircleArrowLeftIcon` | Part Split | Ring pulses, arrow slides left |
| 18 | Circle Arrow Right | `CircleArrowRightIcon` | Transfer Glide | Outer ring stays stationary while the inner arrow glides +2.2px right along its vector. |
| 19 | Circle Arrow Up | `CircleArrowUpIcon` | Transfer Glide | Outer ring stays stationary while the inner arrow glides -2.2px upward along its vector. |
| 20 | Circle Arrow Up Left Exit | `CircleArrowUpLeftExitIcon` | Transfer Glide | Outer 270-degree arc stays anchored while the arrow glides outward up-left through the opening. |
| 21 | Circle Arrow Up Right Exit | `CircleArrowUpRightExitIcon` | Transfer Glide | Outer 270-degree arc stays anchored while the arrow glides outward up-right through the opening. |
| 22 | Circle Chevron Down | `CircleChevronDownIcon` | Transfer Glide | The outer circle stays stationary while the inner chevron glides down +2.2px along its directional vector and returns. |
| 23 | Circle Chevron Left | `CircleChevronLeftIcon` | Compound Badge | Ring pulses, chevron nudges left |
| 24 | Circle Chevron Right | `CircleChevronRightIcon` | Transfer Glide | The outer circle stays stationary while the inner chevron glides right +2.2px along its directional vector and returns. |
| 25 | Circle Chevron Up | `CircleChevronUpIcon` | Transfer Glide | The outer circle stays stationary while the inner chevron glides up -2.2px along its directional vector and returns. |
| 26 | Circle Chevrons Down | `CircleChevronsDownIcon` | Part Split · Transfer Glide | The outer ring remains anchored while both chevrons glide down +2.0px with a causal top-to-bottom stagger. |
| 27 | Circle Chevrons Left | `CircleChevronsLeftIcon` | Part Split · Transfer Glide | The outer ring remains anchored while both chevrons glide left -2.0px with a causal right-to-left stagger. |
| 28 | Circle Chevrons Right | `CircleChevronsRightIcon` | Part Split · Transfer Glide | The outer ring remains anchored while both chevrons glide right +2.0px with a causal left-to-right stagger. |
| 29 | Circle Chevrons Up | `CircleChevronsUpIcon` | Part Split · Transfer Glide | The outer ring remains anchored while both chevrons glide up -2.0px with a causal bottom-to-top stagger. |
| 30 | Circle Fading Arrow Up | `CircleFadingArrowUpIcon` | Part Split · Transfer Glide | The segmented fading ring stays anchored while the upward arrow glides -2.4px along its vertical vector and returns. |
| 31 | Clock Arrow Down | `ClockArrowDownIcon` | Compound Badge · Transfer Glide | Dial arc stays anchored, hands tick gently around (12, 12), and the corner down arrow glides downward and settles. |
| 32 | Clock Arrow Left | `ClockArrowLeftIcon` | Compound Badge · Transfer Glide | Dial arc stays anchored, hands tick gently around (12, 12), and the corner left arrow glides left and settles. |
| 33 | Clock Arrow Right | `ClockArrowRightIcon` | Compound Badge · Transfer Glide | Dial arc stays anchored, hands tick gently around (12, 12), and the corner right arrow glides right and settles. |
| 34 | Clock Arrow Up | `ClockArrowUpIcon` | Part Split · Hinge / Axle | Hands tick, arrow lifts up |
| 35 | Cloud Download | `CloudDownloadIcon` | Transfer Glide | The cloud outline stays anchored while the arrow shaft and chevron glide smoothly downward and reset. |
| 36 | Cloud Upload | `CloudUploadIcon` | Transfer Glide | The cloud outline remains anchored while the arrow shaft and chevron glide upward into the cloud and settle. |
| 37 | Database Arrow Down | `DatabaseArrowDownIcon` | Transfer Glide | Database cylinder stays anchored while the bottom-right arrow glides downward +2.6px along its vector and settles. |
| 38 | Database Arrow Up | `DatabaseArrowUpIcon` | Transfer Glide | Database cylinder stays anchored while the bottom-right arrow glides upward -2.6px along its vector and settles. |
| 39 | Decimals Arrow Left | `DecimalsArrowLeftIcon` | Transfer Glide | Decimal dot stays anchored while the digit and bottom arrow glide left in sync to show decreasing decimal places. |
| 40 | Decimals Arrow Right | `DecimalsArrowRightIcon` | Directional Gesture | Arrow glides right |
| 41 | File Braces Corner | `FileBracesCornerIcon` | Compound Badge | Document sheet remains grounded while the corner curly braces separate symmetrically ±1.2px. |
| 42 | File Check Corner | `FileCheckCornerIcon` | Compound Badge | File outline and folded corner stay anchored while the corner checkmark draws left-to-right in place. |
| 43 | File Code Corner | `FileCodeCornerIcon` | Compound Badge | File page stays anchored while the bottom-left code brackets (< and >) part outward horizontally. |
| 44 | File Minus Corner | `FileMinusCornerIcon` | Compound Badge | File frame stays anchored while the corner minus bar draws and pulses around its center (17, 18). |
| 45 | File Plus Corner | `FilePlusCornerIcon` | Compound Badge | File frame stays anchored while the corner plus rotates one crisp 90° detent around its own center (17, 19). |
| 46 | File Search Corner | `FileSearchCornerIcon` | Compound Badge | File frame stays anchored while the corner magnifier sweeps up-left over the document and returns. |
| 47 | File Type Corner | `FileTypeCornerIcon` | Compound Badge | Anchors the cutaway document frame while the bottom-left T badge draws sequentially and settles around its own center. |
| 48 | File X Corner | `FileXCornerIcon` | Compound Badge | Keeps the cutaway document anchored while the bottom-right X badge draws sequentially and pulses around its own center. |
| 49 | Folder Plus Corner | `FolderPlusCornerIcon` | Compound Badge · 90° Detent | The folder shell stays anchored while the corner plus turns a clean 90° detent around its own geometric center (19, 17). |
| 50 | Git Compare Arrows | `GitCompareArrowsIcon` | Transfer Glide | Anchors both commit nodes while the compare routes trace and the opposing arrowheads glide along their comparison vectors. |
| 51 | Git PR Create Arrow | `GitPullRequestCreateArrowIcon` | Part Split · Draw | Arrow shifts left while plus rotates 90 degrees |
| 52 | Git Pull Request Arrow | `GitPullRequestArrowIcon` | Transfer Glide | Anchors the main trunk and nodes while the PR route traces and the arrowhead glides left toward the target branch. |
| 53 | Hard Drive Download | `HardDriveDownloadIcon` | Transfer Glide · Clipped Entry | The download arrow descends into the clipped drive bay, re-enters from above, and returns to rest as the drive reacts and LEDs blink. |
| 54 | Hard Drive Upload | `HardDriveUploadIcon` | Transfer Glide · Clipped Exit | The upload arrow launches upward out of the clipped drive boundary and re-emerges from the bay rim while the drive LEDs blink. |
| 55 | House Arrow Left | `HouseArrowLeftIcon` | Transfer Glide | House frame and doorway stay anchored while the corner left arrow glides inward toward the home. |
| 56 | House Arrow Right | `HouseArrowRightIcon` | Transfer Glide | House frame and doorway stay anchored while the corner right arrow glides outward away from the home. |
| 57 | Layer Arrow Down | `LayerArrowDownIcon` | Part Split | Top layer lifts slightly while arrow presses downward |
| 58 | Layer Arrow Up | `LayerArrowUpIcon` | Transfer Glide | Layer plane stays grounded while the upward shaft and chevron arrow glide cleanly upward along the vertical axis. |
| 59 | Layers Arrow Down | `LayersArrowDownIcon` | Transfer Glide | Upper and lower layer planes stay anchored while the central downward arrow glides smoothly down through the stack. |
| 60 | Layers Arrow Up | `LayersArrowUpIcon` | Transfer Glide | Stacked layer planes remain grounded while the upward arrow glides cleanly upward from the top layer. |
| 61 | Layout Arrow Down | `LayoutArrowDownIcon` | Transfer Glide | Left layout tiles stay anchored while the vertical downward arrow glides cleanly along the right rail. |
| 62 | Layout Arrow Right | `LayoutArrowRightIcon` | Part Split | Tiles and arrow slide right in causal sequence |
| 63 | List Chevrons Down Up | `ListChevronsDownUpIcon` | Part Split · Opposing Chevrons | The three list rows stay anchored while the top and bottom inward-pointing chevrons glide toward the midline and return. |
| 64 | List Chevrons Up Down | `ListChevronsUpDownIcon` | Part Split · Opposing Chevrons | The three list rows stay anchored while the top and bottom outward-pointing chevrons spread apart vertically and settle back. |
| 65 | List Collapse | `ListCollapseIcon` | Part Split · Fold & Compress | Outer list rows stay anchored while the top and bottom chevrons draw inward toward the center line as the middle row subtly compresses. |
| 66 | List X Corner | `ListXCornerIcon` | Compound Badge | The three list rows stay anchored while the bottom-right X badge remains upright and draws sequentially across both diagonals. |
| 67 | Package Arrow Bend Up Left | `PackageArrowBendUpLeftIcon` | Compound Badge | The isometric package stays grounded while the corner return arrow nudges smoothly left and settles back. |
| 68 | Rectangle Vertical Arrow Down | `RectangleVerticalArrowDownIcon` | Compound inner arrow nudge | Vertical frame stays anchored while the downward arrow slides crisply downward inside it. |
| 69 | Route Arrow Right | `RouteArrowRightIcon` | Multi-part route path trace | The start node anchors while the winding route traces forward into its locked arrowhead. |
| 70 | Shield Arrow Right Enter | `ShieldArrowRightEnterIcon` | Transfer / Mask | Arrow enters 2.4px inside clipped shield. |
| 71 | Shield Cog Corner | `ShieldCogCornerIcon` | Multi-part Badge | Shield stays anchored while the corner gear rotates a clean 45° detent around its own exact center (17.7, 17.7). |
| 72 | Square Arrow Down | `SquareArrowDownIcon` | Multi-part Transfer | Square frame stays anchored while the interior arrow drops smoothly downward and returns to rest. |
| 73 | Square Arrow Down Enter | `SquareArrowDownEnterIcon` | Multi-part Transfer | Open square frame stays anchored while the arrow glides downward into the box and settles back. |
| 74 | Square Arrow Down Exit | `SquareArrowDownExitIcon` | Multi-part Transfer | Open square frame stays anchored while the arrow glides downward out the bottom edge and returns. |
| 75 | Square Arrow Down Left | `SquareArrowDownLeftIcon` | Multi-part Transfer | Square frame stays anchored while the interior arrow nudges smoothly down-left and settles back. |
| 76 | Square Arrow Down Left Enter | `SquareArrowDownLeftEnterIcon` | Transfer / Mask | Arrow enters down-left inside clipped frame. |
| 77 | Square Arrow Down Left Exit | `SquareArrowDownLeftExitIcon` | Multi-part Transfer | Square frame stays anchored while the arrow glides diagonally down-left out of the corner and returns. |
| 78 | Square Arrow Down Right | `SquareArrowDownRightIcon` | Multi-part Transfer | Square frame stays anchored while the interior arrow nudges smoothly down-right and settles back. |
| 79 | Square Arrow Down Right Enter | `SquareArrowDownRightEnterIcon` | Multi-part Transfer | Square frame stays anchored while the arrow glides diagonally down-right into the frame and settles back. |
| 80 | Square Arrow Down Right Exit | `SquareArrowDownRightExitIcon` | Multi-part Transfer | Square frame stays anchored while the arrow glides diagonally down-right out of the corner and returns. |
| 81 | Square Arrow Left | `SquareArrowLeftIcon` | Multi-part Transfer | Square frame stays anchored while the interior arrow nudges smoothly left and settles back. |
| 82 | Square Arrow Left Enter | `SquareArrowLeftEnterIcon` | Multi-part Transfer | Open square frame stays anchored while the arrow glides left into the box and settles back. |
| 83 | Square Arrow Left Exit | `SquareArrowLeftExitIcon` | Multi-part Transfer | Open square frame stays anchored while the arrow glides left out of the box and returns. |
| 84 | Square Arrow Right | `SquareArrowRightIcon` | Transfer / Mask | Arrow glides 2.4px right inside clipped frame. |
| 85 | Square Arrow Right Enter | `SquareArrowRightEnterIcon` | Multi-part Transfer | Open square frame stays anchored while the arrow glides right into the box and settles back. |
| 86 | Square Arrow Right Exit | `SquareArrowRightExitIcon` | Multi-part Transfer | Open square frame stays anchored while the arrow glides right out of the box and returns. |
| 87 | Square Arrow Up | `SquareArrowUpIcon` | Multi-part Transfer | Square frame stays anchored while the interior arrow lifts smoothly upward and returns to rest. |
| 88 | Square Arrow Up Enter | `SquareArrowUpEnterIcon` | Multi-part Transfer | Open square frame stays anchored while the arrow glides upward into the box and settles back. |
| 89 | Square Arrow Up Exit | `SquareArrowUpExitIcon` | Multi-part Transfer | Open square frame stays anchored while the arrow glides upward out of the box and returns. |
| 90 | Square Arrow Up Left | `SquareArrowUpLeftIcon` | Multi-part Transfer | Square frame stays anchored while the interior arrow nudges smoothly up-left and settles back. |
| 91 | Square Arrow Up Left Enter | `SquareArrowUpLeftEnterIcon` | Multi-part Transfer | Open square frame stays anchored while the arrow glides diagonally up-left into the box and returns. |
| 92 | Square Arrow Up Left Exit | `SquareArrowUpLeftExitIcon` | Directional Gesture | Arrow launches -2.2px up-left out of the frame opening |
| 93 | Square Arrow Up Right | `SquareArrowUpRightIcon` | Multi-part Transfer | Square frame stays anchored while the interior arrow nudges smoothly up-right and settles back. |
| 94 | Square Arrow Up Right Enter | `SquareArrowUpRightEnterIcon` | Multi-part Transfer | Open square frame stays anchored while the arrow glides diagonally up-right into the frame and settles back. |
| 95 | Square Arrow Up Right Exit | `SquareArrowUpRightExitIcon` | Multi-part Transfer | Open square frame stays anchored while the arrow glides diagonally up-right out of the corner and returns. |
| 96 | Square Chevron Down | `SquareChevronDownIcon` | Multi-part Direction | Square frame stays anchored while the chevron dips smoothly downward and returns to rest. |
| 97 | Square Chevron Left | `SquareChevronLeftIcon` | Directional Gesture | Chevron shifts -2.2px left inside anchored frame |
| 98 | Square Chevron Right | `SquareChevronRightIcon` | Multi-part Direction | Square frame stays anchored while the chevron nudges smoothly right and returns to rest. |
| 99 | Square Chevron Up | `SquareChevronUpIcon` | Multi-part Direction | Square frame stays anchored while the chevron lifts smoothly upward and returns to rest. |
| 100 | Square Chevrons Down | `SquareChevronsDownIcon` | Multi-part Direction | Square frame stays anchored while both chevrons ripple smoothly downward in sequence. |
| 101 | Square Chevrons Left | `SquareChevronsLeftIcon` | Multi-part Direction | Square frame stays anchored while both chevrons ripple smoothly left in sequence. |
| 102 | Square Chevrons Right | `SquareChevronsRightIcon` | Multi-part Direction | Square frame stays anchored while both chevrons ripple smoothly right in sequence. |
| 103 | Square Chevrons Up | `SquareChevronsUpIcon` | Multi-part Direction | Square frame stays anchored while both chevrons ripple smoothly upward in sequence. |
| 104 | Square Dashed X Corner | `SquareDashedXCornerIcon` | Multi-part Badge | Dashed frame stays anchored while the corner X strokes remain upright and draw sequentially. |
| 105 | Square Plus Corner | `SquarePlusCornerIcon` | Multi-part Badge | Square frame stays anchored while the corner plus draws upright with a subtle in-place pop. |
| 106 | Square Round Corner | `SquareRoundCornerIcon` | Multi-part Draw | Base square edges stay anchored while the rounded corner arc traces smoothly in place. |
| 107 | Stairs Arrow Down Left | `StairsArrowDownLeftIcon` | Multi-part Direction | Staircase stays anchored while the arrow travels cleanly down-left along its shaft. |
| 108 | Stairs Arrow Up Right | `StairsArrowUpRightIcon` | Multi-part Direction | Staircase stays anchored while the arrow travels cleanly up-right along its shaft. |
| 109 | User Round Arrow Left | `UserRoundArrowLeftIcon` | badge-nudge | User stays grounded while the bottom-right arrow nudges cleanly leftward and settles |
| 110 | Waves Arrow Down | `WavesArrowDownIcon` | directional-nudge | Down arrow dips gently toward the water surface as both waves drift horizontally |
| 111 | Waves Arrow Up | `WavesArrowUpIcon` | directional-nudge | Up arrow rises cleanly above the water surface while both waves drift horizontally |
| 112 | Wind Arrow Down | `WindArrowDownIcon` | directional-nudge | Down arrow dips gently while the two swirling wind streams glide slightly rightward |
| 113 | Wind Arrow Up | `WindArrowUpIcon` | directional-nudge | Up arrow rises cleanly while both swirling wind streams glide slightly rightward |

### Commerce (49 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Badge Dollar Sign | `BadgeDollarSignIcon` | Part Split · Inner Glyph | The scalloped badge frame stays still while the dollar stem and S-curve trace sequentially inside. |
| 2 | Badge Euro | `BadgeEuroIcon` | Part Split · Inner Glyph | The outer scalloped badge stays anchored while the euro C-arc and horizontal bar draw sequentially. |
| 3 | Badge Japanese Yen | `BadgeJapaneseYenIcon` | Part Split · Draw & Trace | Outer scalloped seal stays anchored while the inner yen stem, branches, and crossbars draw in top-to-bottom sequence. |
| 4 | Badge Percent | `BadgePercentIcon` | Part Split · Hinge / Axle | Seal rotates 45° detent over percent |
| 5 | Badge Pound Sterling | `BadgePoundSterlingIcon` | Part Split · Draw & Trace | Outer scalloped seal remains grounded while the pound curved stem, middle crossbar, and base bar draw in staggered order. |
| 6 | Boom Box | `BoomBoxIcon` | Mechanical / Acoustic · Bass Woofer Pulse | Boombox chassis and handle stay grounded while both speaker cones pulse around their centers and the top ticks bounce in stagger. |
| 7 | Circle Dollar Sign | `CircleDollarSignIcon` | Part Split · Draw & Trace | The coin ring stays anchored while the vertical stem and S-curve trace sequentially inside. |
| 8 | Circle Dollar Sign Off | `CircleDollarSignOffIcon` | Off / Slash | The broken coin and dollar fragments dim slightly as the diagonal slash draws cleanly across the icon. |
| 9 | Circle Euro | `CircleEuroIcon` | Part Split · Draw | Euro arc draws, bar slides |
| 10 | Circle Percent | `CirclePercentIcon` | Part Split · Draw & Pulse | Outer circle stays anchored as the percent slash draws across and the two dots pulse on opposite corners. |
| 11 | Circle Pound Sterling | `CirclePoundSterlingIcon` | Draw & Trace | Coin rim stays grounded while the pound sterling stem, crossbar, and base draw in staggered sequence. |
| 12 | Credit card | `CreditCardIcon` | Part Split · Hinge / Axle | Card lifts with subtle tilt and stripe nudge |
| 13 | Credit Card Check | `CreditCardCheckIcon` | Compound Badge | Credit card host stays anchored while the corner checkmark draws left-to-right and settles around its own center. |
| 14 | Credit Card Minus | `CreditCardMinusIcon` | Compound Badge | Credit card host stays anchored while the corner minus draws and settles around its own center. |
| 15 | Credit Card Plus | `CreditCardPlusIcon` | Draw & Trace | Plus glyph turns 90 degrees |
| 16 | Credit Card Reader | `CreditCardReaderIcon` | Part Split · Card Insertion | Reader housing stays anchored while the credit card slides smoothly upward into the reader slot and settles back. |
| 17 | Credit Card X | `CreditCardXIcon` | Compound Badge | Credit card host stays anchored while both corner X strokes draw sequentially around their own center. |
| 18 | Diamond Percent | `DiamondPercentIcon` | Part Split · Interior Glyph | Outer diamond frame stays anchored while the interior percent slash draws and both dots pop sequentially around their own centers. |
| 19 | Door Closed Package | `DoorClosedPackageIcon` | Compound Badge | The closed door stays stationary while the doorstep parcel sets down cleanly and its top tape seam draws in. |
| 20 | File Box | `FileBoxIcon` | Compound Badge | Document sheet stays stationary while the lower-left isometric box pops around its own center and its seams draw. |
| 21 | File Chart Column | `FileChartColumnIcon` | Part Split | Bars rise from baseline y=18 |
| 22 | File Chart Column Increasing | `FileChartColumnIncreasingIcon` | Meters & Charts | Document sheet stays stationary while the three column bars rise from their y=18 baseline in left-to-right stagger. |
| 23 | File Chart Line | `FileChartLineIcon` | Draw & Trace | Document sheet and folded corner remain grounded while the trend sparkline draws across with a subtle lift. |
| 24 | File Chart Pie | `FileChartPieIcon` | Part Split · Chart Slice | Document frame and main pie ring stay anchored while the upper-right pie wedge glides outward diagonally. |
| 25 | Folder Box | `FolderBoxIcon` | Directional Gesture | Box lifts above folder corner |
| 26 | Git Graph | `GitGraphIcon` | Draw & Trace | Anchors the commit nodes while the left lane, center trunk, and curved branch trace sequentially and the branch head pulses. |
| 27 | Hand Coins | `HandCoinsIcon` | Transfer Glide | Both coins drop smoothly toward the outstretched palm while the hand dips at wrist (5, 19) to catch them. |
| 28 | Hand Truck | `HandTruckIcon` | Mechanical Axle · Wheel Pivot | The wheel remains planted on the ground while the dolly frame and cargo box tip back -12° around the wheel axle. |
| 29 | Id Card | `IdCardIcon` | Part Split · Reveal | Outer ID card stays anchored while the portrait settles from the bottom edge and the credential lines sweep in. |
| 30 | ID Card Lanyard | `IdCardLanyardIcon` | Mechanical Axle | Badge swings gently from its top lanyard anchor |
| 31 | Iv Bag | `IvBagIcon` | Part Split · Reveal | Bag outline stays anchored while the liquid wave gently tilts and settles and the drip tube traces flow downward. |
| 32 | Japanese Yen | `JapaneseYenIcon` | Draw & Trace | Upper V-arms, vertical stem, and twin crossbars draw sequentially to form the yen mark. |
| 33 | Paper Bag | `PaperBagIcon` | Mechanical Axle | The bag body stays grounded while the rolled top cuff and fold draw smoothly into shape. |
| 34 | Pie Chart | `PieChartIcon` | Directional Gesture | Wedge slides outward |
| 35 | Piggy Bank | `PiggyBankIcon` | Directional Gesture | Body presses gently down on legs pivot (12,20). |
| 36 | Playing Card | `PlayingCardIcon` | Multi-part card center pulse | The card frame stays steady while the center diamond pip pulses crisply in place. |
| 37 | Receipt Euro | `ReceiptEuroIcon` | Multi-part currency symbol draw | Scalloped receipt stays anchored while the euro curve and bar draw inside. |
| 38 | Receipt Japanese Yen | `ReceiptJapaneseYenIcon` | Multi-part currency symbol draw | Scalloped receipt stays anchored while the yen emblem and crossbars draw cleanly. |
| 39 | Receipt Pound Sterling | `ReceiptPoundSterlingIcon` | Multi-part currency symbol draw | Scalloped receipt stays anchored while the pound emblem and crossbars draw cleanly. |
| 40 | Scan Barcode | `ScanBarcodeIcon` | Multi-part corner bracket pulse | Barcode bars stay anchored while the four corner scan brackets subtly close inward. |
| 41 | Scan Box | `ScanBoxIcon` | Multi-part bracket breathe | The isometric box stays anchored while the scan brackets expand slightly around it. |
| 42 | Shopping Bag | `ShoppingBagIcon` | Directional Gesture | Handle lifts cleanly |
| 43 | Shopping Basket | `ShoppingBasketIcon` | Multi-part Lift | Basket body settles lightly while both diagonal handles lift upward smoothly as if picked up. |
| 44 | Shopping cart | `ShoppingCartIcon` | Directional Gesture | Cart glides forward smoothly and returns |
| 45 | Shopping Cart Minus | `ShoppingCartMinusIcon` | Multi-part Badge | Cart rolls slightly forward on its wheels while the upper-right minus bar draws cleanly left-to-right. |
| 46 | Shopping Cart Plus | `ShoppingCartPlusIcon` | Multi-part Badge | Cart rolls gently forward while the upright upper-right plus badge draws sequentially around (19, 5). |
| 47 | Square Chart Gantt | `SquareChartGanttIcon` | Multi-part Data | Square frame stays anchored while the three Gantt timeline bars draw sequentially left-to-right. |
| 48 | Square Percent | `SquarePercentIcon` | Multi-part Draw | Square frame stays anchored while the percent slash draws cleanly and both dots pulse. |
| 49 | Ticket Percent | `TicketPercentIcon` | Multi-part Draw | Ticket silhouette stays anchored while the percent slash draws and both dots pulse. |

### Communication (15 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Bot Message Square | `BotMessageSquareIcon` | Part Split · Blink & Antenna Pivot | Speech-bubble bot head stays grounded while the eyes blink vertically and the antenna tilts at (12, 6). |
| 2 | Calendar Rss | `CalendarRssIcon` | Part Split · Signal Wave | Calendar frame stays anchored while the RSS origin dot pulses and both signal arcs ripple outward sequentially. |
| 3 | Chart Bell Curve | `ChartBellCurveIcon` | Draw & Trace | Bell curve draws left-to-right |
| 4 | Concierge Bell | `ConciergeBellIcon` | Mechanical Plunger | Plunger stem compresses into the dome crown as the top button presses down while the dome gives a quiet resonant pulse and the base stays anchored. |
| 5 | Fast Forward | `FastForwardIcon` | Part Split | Staggered dual triangles sweep forward. |
| 6 | Mail Send | `MailSendIcon` | Transfer Glide | Envelope body and flap stay anchored while the corner send arrow launches toward the upper-right along its tip vector and returns. |
| 7 | Message Circle Reply | `MessageCircleReplyIcon` | Directional Transfer | The speech bubble stays anchored while the locked reply arrow and curved tail nudge left together and settle back. |
| 8 | Message Square Reply | `MessageSquareReplyIcon` | Directional Transfer | The square bubble stays anchored while the locked reply arrow and curved tail nudge left together and settle back. |
| 9 | Message Square Share | `MessageSquareShareIcon` | Directional Transfer | The square bubble stays anchored while the locked corner share arrow glides outward to the upper-right and settles back. |
| 10 | Phone call | `PhoneCallIcon` | Part Split · Hinge / Axle | Handset tilts as signal arcs ripple |
| 11 | Screen Share | `ScreenShareIcon` | Multi-part Transfer | Monitor frame and stand stay grounded while the upper-right share arrow glides outward along its launch vector and settles back. |
| 12 | Screen Share Off | `ScreenShareOffIcon` | Multi-part Badge | Monitor stays anchored while the upper-right X strokes remain upright and draw cleanly in sequence. |
| 13 | Skip Forward | `SkipForwardIcon` | Part Split | Triangle advances toward end bar and settles. |
| 14 | Step Forward | `StepForwardIcon` | Directional Gesture | Triangle drives +2.4px right from anchored bar |
| 15 | Swatch Book | `SwatchBookIcon` | Multi-part Fan | Left swatch strip stays anchored while the middle and right cards fan smoothly outward. |

### Media (31 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Book Audio | `BookAudioIcon` | Part Split · Signal Wave | The book cover stays stationary while the three audio waveform bars pulse vertically in staggered equalizer cadence. |
| 2 | Book Headphones | `BookHeadphonesIcon` | Part Split · Acoustic Beat | The book cover stays anchored while the headband flexes slightly and both earcup circles pulse around their own centers. |
| 3 | Book Image | `BookImageIcon` | Part Split · Draw | Sun lifts as mountain line draws |
| 4 | Bug Play | `BugPlayIcon` | Compound Badge | The bug body and legs remain grounded while the antennae twitch outward from their sockets and the corner play triangle launches right on its own center. |
| 5 | Bug Stop | `BugStopIcon` | Compound Badge | The bug silhouette stays anchored while the corner stop square performs a tactile press detent around its own center (19, 18). |
| 6 | Circle Fading Play | `CircleFadingPlayIcon` | Part Split · Transfer Glide | The segmented fading ring stays anchored while the play triangle nudges forward +1.8px along its playback direction. |
| 7 | Circle Pause | `CirclePauseIcon` | Part Split · Staggered Latch | Outer circle stays anchored as the left and right pause bars lift and settle in staggered beat. |
| 8 | Circle Play | `CirclePlayIcon` | Part Split · Vector Nudge | Outer circle stays anchored while the play triangle nudges forward right along its playback direction and settles. |
| 9 | Circle Stop | `CircleStopIcon` | Part Split · Actuation | Outer ring remains stationary while the inner stop square depresses inward and latches back to rest. |
| 10 | File Headphone | `FileHeadphoneIcon` | Compound Badge | File outline and folded corner stay anchored while the headphone silhouette pulses gently around its own center (8, 16). |
| 11 | File Image | `FileImageIcon` | Part Split · Scene Reveal | File page stays anchored while the sun rises slightly inside the frame and the mountain ridge draws across. |
| 12 | File Music | `FileMusicIcon` | Compound Badge | File frame stays anchored while the musical note lifts and tilts gently around its note head at (6, 20). |
| 13 | File Play | `FilePlayIcon` | Part Split · Play Nudge | File frame stays anchored while the play triangle nudges forward along its playback direction around (12.5, 14). |
| 14 | File Video Camera | `FileVideoCameraIcon` | Mechanical Axle | Camera tilts up and lifts |
| 15 | File Volume | `FileVolumeIcon` | Part Split · Signal Wave | Anchors the document and fold while the speaker cone pulses and the sound wave radiates outward. |
| 16 | Image Play | `ImagePlayIcon` | Compound Badge | Image frame stays stationary while the play triangle nudges forward and pulses around its own center. |
| 17 | Keyboard Music | `KeyboardMusicIcon` | Part Split · Arpeggio Key Wave | Keyboard chassis, top bar, and deck rail remain anchored while the four key dividers press downward in a left-to-right arpeggio wave and the two upper indicator dots pulse. |
| 18 | List Music | `ListMusicIcon` | Mechanical Axle · Sway | The three playlist lines stay anchored while the musical note lifts slightly and sways smoothly around its note-head center. |
| 19 | List Video | `ListVideoIcon` | Part Split · Play Pulse | The three playlist rows stay anchored while only the play triangle nudges forward slightly and pulses around its geometric center. |
| 20 | Mic Audio Lines | `MicAudioLinesIcon` | Audio / Waveform | The microphone capsule and stand stay anchored while the flanking audio equalizer bars pulse vertically around their midlines with a causal stagger. |
| 21 | Monitor Pause | `MonitorPauseIcon` | Staggered Pulse | The monitor frame and stand stay grounded while the left and right pause bars compress subtly in sequence around their midlines. |
| 22 | Monitor Play | `MonitorPlayIcon` | Directional Gesture | Play presses right & scales 1.1x inside MonitorPlayLu. |
| 23 | Monitor Speaker | `MonitorSpeakerIcon` | Audio / Pulse | The monitor and speaker enclosure stay anchored while the woofer cone pulses outward and the tweeter indicator pops subtly. |
| 24 | Monitor Stop | `MonitorStopIcon` | Pulse / Latch | The monitor frame and stand stay grounded while the center stop square presses inward with a crisp latch pulse. |
| 25 | Octagon Pause | `OctagonPauseIcon` | Staggered Pulse | The octagon frame stays grounded while the two vertical pause bars compress sequentially around their midlines. |
| 26 | Rectangle Horizontal Play | `RectangleHorizontalPlayIcon` | Directional Gesture | Play triangle advances 1.6px & scales 1.1x. |
| 27 | Square Pause | `SquarePauseIcon` | Multi-part Pulse | Square frame stays anchored while both pause bars subtly compress vertically in sequence. |
| 28 | Square Play | `SquarePlayIcon` | Multi-part Play | Square frame stays anchored while the play triangle nudges crisply forward. |
| 29 | Stop | `SquareStopIcon` | Directional Gesture | Crisp latch compression around center. |
| 30 | Switch Camera | `SwitchCameraIcon` | Part Split | Arrows slide ±1.8px opposite as lens pulses 1.12× |
| 31 | Tv Minimal Play | `TvMinimalPlayIcon` | pulse-anchor | TV stand and frame stay grounded while the play triangle nudges slightly forward and pulses |

### Files & Folders (18 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Book Bookmark | `BookBookmarkIcon` | Compound Badge | The book cover stays anchored while the ribbon bookmark extends downward from its top binding edge and settles. |
| 2 | Book Copy | `BookCopyIcon` | Transfer Glide | The front and back stacked volumes separate smoothly along opposite diagonals to emphasize duplication. |
| 3 | Clipboard Copy | `ClipboardCopyIcon` | Directional Gesture | Copy arrow glides into board |
| 4 | Clipboard Paste | `ClipboardPasteIcon` | Transfer Glide | Clipboard clip and board frame remain grounded while the paste arrow glides rightward along its exact vector and returns. |
| 5 | Eighth Note | `EighthNoteIcon` | Mechanical Axle · Notehead Pivot | The notehead circle stays grounded while the stem and flag sway around the notehead center without detaching. |
| 6 | File Archive | `FileArchiveIcon` | Part Split · Zipper Track | Document sheet and folded corner stay anchored while the zipper pull slides upward and teeth pulse sequentially. |
| 7 | Folder Archive | `FolderArchiveIcon` | Part Split · Zipper Track | The folder shell stays anchored while the archive zipper pull slides upward along the track and the two zipper dashes respond sequentially. |
| 8 | Folder Bookmark | `FolderBookmarkIcon` | Reveal & Clip · Ribbon Tuck | The folder shell stays grounded while the bookmark ribbon tucks up behind the top rim clip and drops smoothly back into place. |
| 9 | Half Note | `HalfNoteIcon` | Part Split · Signal Wave | Notehead pulses softly on the beat around (12, 18) while the vertical stem draws upward from its tangent. |
| 10 | Sixteenth Notes | `SixteenthNotesIcon` | Mechanical Axle | Beamed notes sway rhythmically from top bar. |
| 11 | Square Bookmark | `SquareBookmarkIcon` | Multi-part Reveal | Square frame stays anchored while the top-right bookmark ribbon dips gently downward and settles back. |
| 12 | Sticky Note | `StickyNoteIcon` | Multi-part Peel | Note body stays anchored while the folded corner peels gently inward and settles. |
| 13 | Sticky Note Check | `StickyNoteCheckIcon` | Multi-part Check | Sticky note body stays anchored while the corner checkmark draws cleanly left to right. |
| 14 | Sticky Note Minus | `StickyNoteMinusIcon` | Multi-part Badge | Note body stays anchored while the corner minus bar draws crisply in place. |
| 15 | Sticky Note Off | `StickyNoteOffIcon` | Multi-part Strike | Split sticky note stays anchored while the diagonal slash draws cleanly across. |
| 16 | Sticky Note Plus | `StickyNotePlusIcon` | Multi-part Badge | Note body stays anchored while the corner plus draws upright with a subtle in-place pop. |
| 17 | Sticky Note X | `StickyNoteXIcon` | Compound Badge | Fold lifts 8° as X turns a 90° detent |
| 18 | Sticky Notes | `StickyNotesIcon` | Multi-part Layers | Front note stays anchored while the back sticky note peeks smoothly up-right. |

### Development (28 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | External Link | `ExternalLinkIcon` | Directional Gesture | Arrow launches upper-right |
| 2 | File Braces | `FileBracesIcon` | Part Split · Brace Expansion | Document sheet and folded corner stay anchored while the left and right curly braces expand symmetrically outward. |
| 3 | File Code | `FileCodeIcon` | Part Split | Angle brackets gently part outward. |
| 4 | File Database | `FileDatabaseIcon` | Directional Gesture | Database stack lifts from file |
| 5 | File Terminal | `FileTerminalIcon` | Part Split · Prompt & Cursor | Anchors the document and dog-ear while the prompt chevron nudges right and the terminal cursor pulses. |
| 6 | Folder Code | `FolderCodeIcon` | Part Split · Tag Spread | The folder body stays anchored while the left and right angle brackets separate outward symmetrically and settle back. |
| 7 | Folder Git | `FolderGitIcon` | Part Split · Draw | Node scales, branches draw |
| 8 | Git Branch | `GitBranchIcon` | Part Split · Draw | Branch path traces out to the target node. |
| 9 | Git Branch Minus | `GitBranchMinusIcon` | Compound Badge | Keeps the git branch trunk and nodes stationary while the bottom-right minus badge draws and pulses around its own center. |
| 10 | Git Branch Plus | `GitBranchPlusIcon` | Compound Badge | Keeps the git branch trunk and nodes anchored while the bottom-right plus badge rotates a crisp 90-degree detent around its own center. |
| 11 | Git Commit | `GitCommitIcon` | Directional Gesture | Center commit node locks in on its rail. |
| 12 | Git Commit Vertical | `GitCommitVerticalIcon` | Part Split · Commit Latch | Draws the incoming and outgoing vertical commit lines in sequence as the center commit node latches with a restrained pulse. |
| 13 | Git Merge | `GitMergeIcon` | Part Split · Draw | Merge curve draws smoothly into main trunk. |
| 14 | Git Merge Conflict | `GitMergeConflictIcon` | Compound Badge | Keeps the branch paths and target node stationary while the top-left conflict X draws sequentially and settles around its own center. |
| 15 | Globe Code | `GlobeCodeIcon` | Part Split · Hinge / Axle | Globe rotates slightly as code brackets spread outward |
| 16 | House Plug | `HousePlugIcon` | Part Split · Draw & Trace | House and cord stay anchored while both plug prongs extend cleanly via pathLength and the plug housing pulses in place. |
| 17 | Message Circle Code | `MessageCircleCodeIcon` | Part Split · Transfer Glide | The speech bubble remains stationary while the left and right angle brackets nudge symmetrically outward inside the bubble and return. |
| 18 | Message Square Code | `MessageSquareCodeIcon` | Part Split | Code brackets slide outward inside the bubble |
| 19 | Monitor Cloud | `MonitorCloudIcon` | Float / Settle | The monitor frame and stand stay grounded while the interior cloud floats gently upward and settles back. |
| 20 | Non Binary | `NonBinaryIcon` | Compound Badge | The circle and vertical stem stay anchored while the upper star bars draw sequentially around their center (12, 6). |
| 21 | Pen Tool | `PenToolIcon` | Mechanical Axle | The handle grip stays anchored while the fountain nib rocks gently from its tip (3, 3) and the slit line draws in. |
| 22 | Qr Code | `QrCodeIcon` | Multi-part corner finder pulse | The three corner finder squares pulse softly in sequence around their own centers. |
| 23 | Scan Qr Code | `ScanQrCodeIcon` | Multi-part Scan | Viewfinder corners stay locked while the QR finder square pulses cleanly and the data bracket traces into place. |
| 24 | Search Code | `SearchCodeIcon` | Multi-part Inspect | Magnifying glass stays grounded while the angle brackets nudge cleanly outward as code is scanned. |
| 25 | Square Code | `SquareCodeIcon` | Multi-part Expand | Square frame stays anchored while the angle brackets nudge cleanly outward and settle back. |
| 26 | Square Dashed Bottom Code | `SquareDashedBottomCodeIcon` | Multi-part Expand | Frame stays anchored while code chevrons nudge outward and bottom dashes blink sequentially. |
| 27 | Square Terminal | `SquareTerminalIcon` | Multi-part Signal | Square frame stays anchored while the prompt chevron nudges forward and cursor blinks. |
| 28 | Table Cells Merge | `TableCellsMergeIcon` | Multi-part Grid | Table frame stays anchored while the horizontal rows draw and outer dividers fade softly. |

### Security (22 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Book Key | `BookKeyIcon` | Compound Badge · Mechanical Turn | Book body remains anchored while the top-right key turns around its bow center (17, 10). |
| 2 | Book Lock | `BookLockIcon` | Compound Badge · Lock Latch | Book silhouette stays anchored while the padlock shackle lifts out of its sockets and the lock body settles at (16, 11). |
| 3 | Brick Wall Shield | `BrickWallShieldIcon` | Compound Badge | Brick wall stays grounded while the corner shield badge locks into place around its own center (18, 17). |
| 4 | Earth Lock | `EarthLockIcon` | Compound Badge · Lock Latch | The globe host stays grounded while the top-right lock shackle lifts and latches onto the pulsing padlock body around its own center. |
| 5 | File Badge | `FileBadgeIcon` | Compound Badge | Document frame stays anchored while the seal pulses at its own center and the ribbon tails sway below. |
| 6 | File Key | `FileKeyIcon` | Mechanical Axle | Key turns from bow pivot |
| 7 | File Lock | `FileLockIcon` | Compound Badge | File frame stays anchored while the padlock shackle lifts cleanly from its sockets and the lock body settles. |
| 8 | File Scan | `FileScanIcon` | Compound Badge | File frame stays anchored while the four corner scan brackets pulse radially outward around the reticle center (18, 18). |
| 9 | Folder Key | `FolderKeyIcon` | Compound Badge · Mechanical Axle | The folder shell stays stationary while the isolated corner key turns smoothly around its bow axle (19, 20) and returns. |
| 10 | Folder Lock | `FolderLockIcon` | Compound Badge · Shackle Latch | The folder shell stays anchored while the corner padlock shackle lifts cleanly from its sockets and the lock body settles into latch. |
| 11 | Globe Lock | `GlobeLockIcon` | Compound Badge | Anchors the globe and padlock body while the lock shackle rises cleanly from its sockets. |
| 12 | Mail Badge | `MailBadgeIcon` | Compound Badge | Envelope body and flap stay anchored while the corner seal pulses on (19, 14) and its ribbon tails drop softly downward. |
| 13 | Message Square Lock | `MessageSquareLockIcon` | Compound Badge | The square bubble and padlock body remain anchored while the lock shackle lifts upward and settles back into its sockets. |
| 14 | Rotate Ccw Key | `RotateCcwKeyIcon` | Multi-part history arc + key pulse | Outer CCW history arc traces around while the central key stays upright and pulses. |
| 15 | Scan Eye | `ScanEyeIcon` | Multi-part iris blink + bracket focus | The eye gives one calm vertical blink inside the subtly focusing scan frame. |
| 16 | Shield Lock | `ShieldLockIcon` | Directional Gesture | Padlock shackle lifts cleanly above shield body. |
| 17 | User Key | `UserKeyIcon` | badge-turn | User silhouette anchors while the corner key rises slightly and turns gently in place |
| 18 | User Lock | `UserLockIcon` | badge-latch | User and padlock body stay anchored as the shackle lifts up cleanly and re-latches |
| 19 | User Round Key | `UserRoundKeyIcon` | badge-turn | Round user silhouette anchors while the corner key rises slightly and turns gently around (19, 19) |
| 20 | User Round Shield | `UserRoundShieldIcon` | badge-pop | Round user stays grounded while the shield badge pulses subtly around its center (18, 17.06) |
| 21 | User Shield | `UserShieldIcon` | Part Split | User shifts -1.4px left as shield scales 1.1× |
| 22 | Wifi Lock | `WifiLockIcon` | badge-latch | Wi-Fi arcs and lock body stay anchored while the shackle rises cleanly and re-latches |

### Users (22 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Book Heart | `BookHeartIcon` | Compound Emblem · Lub-Dub Pulse | Book shell stays anchored while the cover heart performs a two-beat lub-dub pulse around its own center (12, 9.75). |
| 2 | Book User | `BookUserIcon` | Part Split · Profile Reveal | Book silhouette stays anchored while the cover user head nods slightly and the shoulder arc traces in. |
| 3 | Calendar Heart | `CalendarHeartIcon` | Compound Badge | The calendar frame stays anchored while the top rings lift subtly and the corner heart gives a quiet lub-dub pulse around its own center (18, 17.75). |
| 4 | Circle Person Arms Spread | `CirclePersonArmsSpreadIcon` | Part Split · Gesture | Outer circle and legs remain grounded while the spread arms draw open around the shoulder joint and the head lifts slightly. |
| 5 | Circle User | `CircleUserIcon` | Part Split · Portrait | Outer avatar frame stays grounded while the head lifts slightly and the shoulder path traces cleanly to the rim. |
| 6 | Circle User Round | `CircleUserRoundIcon` | Part Split · Portrait | Outer frame stays anchored while the round head lifts softly and the curved shoulder arc traces rim-to-rim. |
| 7 | File Heart | `FileHeartIcon` | Compound Badge | File outline and folded corner stay anchored while the corner heart performs a quiet lub-dub pulse around (7, 19). |
| 8 | File User | `FileUserIcon` | Part Split · Portrait Reveal | Keeps the page and dog-ear stationary while the user head lifts gently and the shoulder arc traces across the bottom edge. |
| 9 | Folder Heart | `FolderHeartIcon` | Compound Badge · Lub-Dub Pulse | The folder shell stays grounded while the isolated corner heart delivers one quiet lub-dub beat around its own center (18, 19). |
| 10 | Folder User | `FolderUserIcon` | Compound Badge · Corner User | The folder remains anchored while the corner user shoulders draw on and the head pops gently at its own center. |
| 11 | Folder Users | `FolderUsersIcon` | Compound Badge · Staggered Users | The folder stays anchored while the foreground user pulses around its own center and the secondary user steps outward right. |
| 12 | Hand Heart | `HandHeartIcon` | Part Split · Heartbeat & Cradle | The cradling hand remains anchored while the floating heart lifts slightly and gives a calm double-beat pulse around its center. |
| 13 | House Heart | `HouseHeartIcon` | Part Split · Heartbeat | House frame stays grounded while the interior heart performs a quiet lub-dub beat around its visual center (12, 13.5). |
| 14 | Message Circle Heart | `MessageCircleHeartIcon` | Pulse / Heartbeat | The speech bubble remains grounded while the interior heart gives a quiet double lub-dub pulse around its visual center (12.4, 12.7). |
| 15 | Message Square Heart | `MessageSquareHeartIcon` | Pulse / Heartbeat | The square bubble remains grounded while the interior heart gives a quiet double lub-dub pulse around its center (12, 11.46). |
| 16 | Scan Heart | `ScanHeartIcon` | Part Split | Scan frame widens 1.07x as heart pulses 1.12x. |
| 17 | Shield User | `ShieldUserIcon` | Multi-part Reveal | Shield stays grounded while the user avatar nods softly and the shoulder arc traces smoothly across. |
| 18 | Smartphone User Round | `SmartphoneUserRoundIcon` | Multi-part Badge | Phone frame stays anchored while the corner user head nods softly and the shoulder arc traces in place. |
| 19 | Square User | `SquareUserIcon` | Multi-part Profile | Square frame stays anchored while the user head nods subtly above the shoulders. |
| 20 | Square User Round | `SquareUserRoundIcon` | Multi-part Profile | Square frame stays anchored while the round user head nods subtly above the shoulders. |
| 21 | User Group | `UserGroupIcon` | Compound Badge | Side members step ±1.5px outward around center lead |
| 22 | User Round Group | `UserRoundGroupIcon` | stagger-pop | Center foreground user stays grounded as the two background group heads lift gently in sequence |

### Devices (8 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Car Battery | `CarBatteryIcon` | Compound Badge · Polarity Charge | Battery housing and posts stay grounded while the negative and positive polarity symbols draw and pulse at their own centers. |
| 2 | File Signal | `FileSignalIcon` | Part Split · Signal Wave | File frame stays anchored while the signal dot anchors the emission and the inner and outer arcs ripple outward in sequence. |
| 3 | Hard Drive | `HardDriveIcon` | Part Split | Status LEDs blink sequentially on bay front. |
| 4 | House Wifi | `HouseWifiIcon` | Part Split · Signal Wave | House stays anchored while the wifi emitter dot pulses and both signal arcs radiate upward in causal sequence. |
| 5 | Monitor Smartphone | `MonitorSmartphoneIcon` | Compound Badge | The desktop monitor and stand remain anchored while the companion smartphone lifts gently upward beside it and settles back. |
| 6 | Square Dashed Mouse Pointer | `SquareDashedMousePointerIcon` | Multi-part Cursor | Dashed selection box stays anchored while the corner pointer makes a crisp click press inward. |
| 7 | Square Mouse Pointer | `SquareMousePointerIcon` | Multi-part Click | Square frame stays anchored while the pointer arrow performs a crisp inward click tap. |
| 8 | Tablet Smartphone | `TabletSmartphoneIcon` | Multi-part Layers | Back tablet stays anchored while the foreground phone nudges slightly down-left. |

### Weather & Nature (38 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Ball Wave | `BallWaveIcon` | Part Split · Signal Wave | The beach ball bobs upward and rolls around its center (12, 9) while the ocean wave swells smoothly beneath it. |
| 2 | Big Wave | `BigWaveIcon` | Part Split · Crest Surge | The lower swell stays grounded while the curling wave crest surges forward and up (+1.8px, -1.2px) followed by a staggered ripple. |
| 3 | Brick Wall Fire | `BrickWallFireIcon` | Compound Badge | Brick wall remains anchored while the corner flame flickers upward from its own base pivot at (17, 21). |
| 4 | Broom Sparkles | `BroomSparklesIcon` | Compound Badge | Broom sweeps from its upper grip (20, 4) while each of the three sparkles twinkles independently around its own center. |
| 5 | Circle Star | `CircleStarIcon` | Mechanical Axle | Outer medal circle stays stationary while the five-pointed star rotates one 72° symmetry detent around its own center. |
| 6 | Cloud Lightning | `CloudLightningIcon` | Compound Badge | Cloud lifts, bolt strikes down |
| 7 | Cloud Moon | `CloudMoonIcon` | Part Split · Celestial | The foreground cloud stays anchored while the crescent moon tilts gently behind it around its own center. |
| 8 | Cloud Moon Rain | `CloudMoonRainIcon` | Part Split · Celestial & Rain | The cloud remains grounded while the crescent moon tilts behind it and the two raindrops fall in sequence. |
| 9 | Cloud Rain | `CloudRainIcon` | Part Split | Staggered raindrop fall |
| 10 | Cloud Rain Wind | `CloudRainWindIcon` | Part Split · Directional Rain | The cloud remains anchored while the three wind-slanted rain streaks travel diagonally along their down-left vector. |
| 11 | Cloud Snow | `CloudSnowIcon` | Part Split · Snow Drift | The cloud stays anchored while three staggered columns of snowflakes sway side-to-side as they drift downward. |
| 12 | Cloud Sun | `CloudSunIcon` | Part Split · Celestial | The foreground cloud stays still while the sun disc warms slightly and the four sun rays radiate outward along their vectors. |
| 13 | Cloud Sun Rain | `CloudSunRainIcon` | Part Split · Sun & Rain | The cloud stays grounded while the sun rays radiate outward above it and the two raindrops fall in sequence. |
| 14 | Database Zap | `DatabaseZapIcon` | Compound Badge | Database cylinder stays anchored while the corner lightning bolt traces and pulses around its own center (20, 17). |
| 15 | File Text Sparkles | `FileTextSparklesIcon` | Compound Sparkles | Keeps the document silhouette static while text lines draw cleanly and each corner sparkle twinkles around its own center. |
| 16 | Folder Tree | `FolderTreeIcon` | Part Split · Tree Stagger | Root trunk stays anchored while the upper branch draws on and both child folders indent outward in staggered sequence. |
| 17 | Glass Water | `GlassWaterIcon` | Part Split · Liquid Wave | Keeps the glass tumbler grounded while the water wave tilts and settles gently inside the rim. |
| 18 | Graph Star | `GraphStarIcon` | Part Split · Signal Wave | Central hub at (11, 12) pulses while the five spoke connections trace radially toward the anchored satellite nodes. |
| 19 | Image Sparkles | `ImageSparklesIcon` | Compound Badge | Image frame stays stationary while the two corner sparkles twinkle and rotate sequentially around their own centers. |
| 20 | List Tree | `ListTreeIcon` | Draw & Trace · Hierarchy Cascade | The root row stays anchored while the vertical trunk and mid-branch draw downward into the staggered child rows. |
| 21 | Moon Star | `MoonStarIcon` | Compound Badge | The crescent moon rocks gently around (12, 12) while the corner sparkle cross pulses cleanly around its own center (20, 5). |
| 22 | Mop Sparkles | `MopSparklesIcon` | Compound Badge | The mop head and handle sweep gently side-to-side while the upper-left and lower-right sparkles twinkle sequentially. |
| 23 | Mountain Snow | `MountainSnowIcon` | Draw / Reveal | The mountain silhouette stays grounded while the snow-cap ridge line draws smoothly across the upper slope. |
| 24 | Pencil Sparkles | `PencilSparklesIcon` | Compound Badge | The pencil rocks delicately from its tip (2.5, 21.5) while the flanking sparkles twinkle sequentially around their own centers. |
| 25 | Plug Zap | `PlugZapIcon` | Compound bolt draw | Plug silhouette stays anchored while the lightning bolt draws crisply in place. |
| 26 | Search Sparkles | `SearchSparklesIcon` | Multi-part Badge | Magnifying glass stays anchored while both upper-right sparkles twinkle in place with staggered scale pulses. |
| 27 | Soap Dispenser Droplet | `SoapDispenserDropletIcon` | Multi-part Pump | Pump nozzle presses down smoothly while the soap droplet settles slightly downward with a soft pulse. |
| 28 | Square Sparkles | `SquareSparklesIcon` | Multi-part Sparkle | Square frame stays anchored while the corner star shimmers softly around its own center. |
| 29 | Square Star | `SquareStarIcon` | Multi-part Pulse | Square frame stays anchored while the centered star scales and tilts lightly. |
| 30 | Sun Snow | `SunSnowIcon` | Multi-part Weather | Sun half glows gently while the snowflake side gives a calm crystalline turn around its axis. |
| 31 | Tent Tree | `TentTreeIcon` | Multi-part Nature | Tent stays anchored while the pine tree sways lightly and the sun pulses softly. |
| 32 | Thermometer Snowflake | `ThermometerSnowflakeIcon` | Part Split | Snowflake rotates -16° as bulb pulses 1.07× |
| 33 | Thermometer Sun | `ThermometerSunIcon` | Multi-part Weather | Thermometer stays anchored while the sun arc and rays pulse gently. |
| 34 | Toothbrush Sparkles | `ToothbrushSparklesIcon` | sparkle-pop | Toothbrush stays anchored while all three surrounding sparkles pop cleanly in staggered sequence around their own centers |
| 35 | Trash Leaf | `TrashLeafIcon` | hinge-lid | Trash lid hinges open from its left pin while the organic leaf badge pulses softly at its own center |
| 36 | User Round Star | `UserRoundStarIcon` | badge-pop | Round user stays anchored while the corner star pulses cleanly around its own center (17.01, 17.04) |
| 37 | User Star | `UserStarIcon` | badge-pop | User stays grounded while the corner star pulses gently around its own center (17.01, 17.04) |
| 38 | Wand Sparkles | `WandSparklesIcon` | sparkle-pop | Wand rocks gently from its handle while all three flanking sparkles pop cleanly in sequence |

### Maps & Travel (17 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Cable Car | `CableCarIcon` | Transfer Glide | The inclined overhead cable stays stationary while the suspended gondola glides uphill along the exact -0.25 cable slope with a slight pendulum sway. |
| 2 | Chart Radar | `ChartRadarIcon` | Directional Gesture | Data polygon expands 1.09 on spokes |
| 3 | Drafting Compass | `DraftingCompassIcon` | Mechanical Axle | The top hinge ring stays pinned at (12, 5) while both legs pivot symmetrically open ±9° and the scribe arc draws across. |
| 4 | Map Pin | `MapPinIcon` | Directional Gesture | Lifts and settles on tip |
| 5 | Map Pin Check | `MapPinCheckIcon` | Compound Badge | Map pin body and center dot stay anchored while the corner checkmark draws left-to-right with a soft scale settle on (19, 18). |
| 6 | Map Pin Check Inside | `MapPinCheckInsideIcon` | Compound Badge | Map pin silhouette stays anchored while the interior checkmark draws left-to-right with a soft scale settle on (12, 10). |
| 7 | Map Pin House | `MapPinHouseIcon` | Compound Badge | The map pin and center circle stay anchored while the corner house badge settles from its baseline (18, 22) and its doorway draws upward. |
| 8 | Map Pin Minus | `MapPinMinusIcon` | Compound Badge | The map pin silhouette and dot stay stationary while the corner minus bar draws across and pulses gently around (19, 18). |
| 9 | Map Pin Minus Inside | `MapPinMinusInsideIcon` | Compound Badge | Pin lifts off its point while minus contracts |
| 10 | Map Pin Off | `MapPinOffIcon` | Off / Slash | The split pin strokes dim subtly to 0.78 opacity in place while the diagonal slash draws cleanly from top-left to bottom-right. |
| 11 | Map Pin Pen | `MapPinPenIcon` | Compound Badge | The map pin stays anchored while the corner pen pivots delicately from its nib tip (13.2, 21.8) in a brief writing motion. |
| 12 | Map Pin Plus | `MapPinPlusIcon` | Compound Badge | The map pin stays stationary while the upright corner plus draws sequentially and settles with a restrained pulse around (19, 18). |
| 13 | Map Pin Plus Inside | `MapPinPlusInsideIcon` | Compound Badge | The pin silhouette stays grounded while the interior plus remains strictly upright, drawing its bars sequentially with a subtle pulse around (12, 10). |
| 14 | Map Pin Search | `MapPinSearchIcon` | Compound Badge | The map pin stays anchored while the locked magnifier lens and handle perform a gentle inspection sweep around (18, 18). |
| 15 | Map Pin X | `MapPinXIcon` | Compound Badge | The map pin stays stationary while the upright corner cross draws both diagonal strokes sequentially with a restrained pulse around (19, 18). |
| 16 | Map Pin X Inside | `MapPinXInsideIcon` | Part Split · Hinge / Axle | Pin lifts off its point as X rotates 90 degrees |
| 17 | Tickets Plane | `TicketsPlaneIcon` | directional-glide | Rear ticket stub fans gently while the miniature plane silhouette glides along its climb vector |

### Shapes (249 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Alarm Clock Check | `AlarmClockCheckIcon` | Draw & Trace | The clock body and legs stay grounded as the top bells tap upward and the inner checkmark draws left-to-right. |
| 2 | Alarm Clock Minus | `AlarmClockMinusIcon` | Compound Badge | Clock tilts -10° as minus latches |
| 3 | Alarm Clock Plus | `AlarmClockPlusIcon` | Compound Badge · Draw | Clock ring and feet stay anchored; bells tap upward while interior + stays upright with sequential pathLength draw and subtle pulse at (12, 13). |
| 4 | App Window Mac Minus | `AppWindowMacMinusIcon` | Compound Badge | The window silhouette and dots stay static while the corner minus stroke draws and snaps at its own (19, 17) center. |
| 5 | App Window Mac Plus | `AppWindowMacPlusIcon` | Compound Badge | The window frame and header dots stay anchored while the corner plus turns 90° around its own (19, 17) center. |
| 6 | App Window Mac X | `AppWindowMacXIcon` | Compound Badge | The window frame and dots stay fixed while the two corner X strokes draw sequentially. |
| 7 | App Window Minus | `AppWindowMinusIcon` | Compound Badge | The browser window and header tabs stay grounded while the corner minus stroke draws at its own (19, 17) center. |
| 8 | App Window Plus | `AppWindowPlusIcon` | Compound Badge | The browser window and header tabs remain fixed while the corner plus rotates 90° around its own (19, 17) center. |
| 9 | App Window X | `AppWindowXIcon` | Compound Badge | Close cross turns 90° detent |
| 10 | Archive X | `ArchiveXIcon` | Compound Badge | The archive body stays fixed while the lid settles softly and both inner cross strokes draw in sequence. |
| 11 | Arrow Down From Line | `ArrowDownFromLineIcon` | Transfer Glide · Anchored Boundary | The top boundary line stays anchored while the arrow glides downward away from it inside a clipped region. |
| 12 | Arrow Down To Dot | `ArrowDownToDotIcon` | Transfer Glide · Target Dot | The arrow glides downward toward the target dot while the dot at (12, 21) pulses gently to acknowledge arrival. |
| 13 | Arrow Down To Line | `ArrowDownToLineIcon` | Transfer Glide · Anchored Boundary | The bottom baseline stays anchored while the arrow glides downward toward it inside a clipped boundary and settles. |
| 14 | Arrow Left From Line | `ArrowLeftFromLineIcon` | Transfer / Mask | Arrow launches -2.6px left through clip |
| 15 | Arrow Left To Line | `ArrowLeftToLineIcon` | Transfer Glide · Anchored Boundary | The left boundary line stays fixed while the arrow glides leftward toward it inside a clipped boundary and settles. |
| 16 | Arrow Right From Line | `ArrowRightFromLineIcon` | Transfer Glide · Anchored Boundary | The left boundary line stays anchored while the arrow glides rightward away from it inside a clipped boundary. |
| 17 | Arrow Right To Line | `ArrowRightToLineIcon` | Transfer Glide · Anchored Boundary | The right boundary line stays anchored while the arrow glides rightward toward it inside a clipped boundary and settles. |
| 18 | Arrow Up From Dot | `ArrowUpFromDotIcon` | Part Split | Arrow launches -2.6px from pulsing dot |
| 19 | Arrow Up From Line | `ArrowUpFromLineIcon` | Transfer Glide · Anchored Boundary | The bottom baseline stays anchored while the arrow glides upward away from it inside a clipped boundary. |
| 20 | Arrow Up To Line | `ArrowUpToLineIcon` | Transfer Glide · Anchored Boundary | The top boundary line stays anchored while the arrow glides upward toward it inside a clipped boundary and settles. |
| 21 | Arrows Up From Line | `ArrowsUpFromLineIcon` | Transfer Glide | The bottom baseline stays anchored at y=21 while the left and right upward arrows rise off the line with a crisp stagger. |
| 22 | Audio Lines X | `AudioLinesXIcon` | Compound Badge | The six audio bar segments remain anchored while the two corner X strokes draw sequentially at the lower right. |
| 23 | Badge Check | `BadgeCheckIcon` | Compound Badge | Badge pulses 1.07 as check draws |
| 24 | Badge Minus | `BadgeMinusIcon` | Part Split · Draw & Trace | Outer scalloped seal stays stationary while the inner minus bar draws and expands horizontally around its center (12, 12). |
| 25 | Badge Plus | `BadgePlusIcon` | Mechanical Axle | Outer scalloped seal stays anchored while the inner plus cross rotates cleanly by a 90° mechanical detent around (12, 12). |
| 26 | Badge X | `BadgeXIcon` | Compound Badge | Cross turns 90° inside pulsing badge |
| 27 | Banknote Check | `BanknoteCheckIcon` | Compound Badge | The banknote body stays grounded while the bottom-right checkmark draws in cleanly around its own center (19, 19). |
| 28 | Banknote X | `BanknoteXIcon` | Compound Badge | The banknote body stays anchored while the two corner X strokes draw sequentially in place. |
| 29 | Battery Plus | `BatteryPlusIcon` | Compound Badge · In-Place Plus | The battery casing and terminal stay stationary while the inner plus strokes draw sequentially and pulse around their center (10, 12). |
| 30 | Bell Check | `BellCheckIcon` | Compound Badge · Check & Clapper | The bell dome stays anchored while the top-right check draws cleanly around (18, 8) and the clapper gives a restrained swing. |
| 31 | Bell Dot | `BellDotIcon` | Part Split · Hinge / Axle | Bell sways from crown as dot pulses |
| 32 | Bell Minus | `BellMinusIcon` | Compound Badge · Minus Latch | The bell dome stays anchored while the minus bar draws cleanly around its own center (18, 8) and the clapper settles quietly. |
| 33 | Bell Plus | `BellPlusIcon` | Compound Badge · Plus Latch | The bell dome stays anchored while the corner plus draws and pulses around (18, 8) and the clapper nudges lightly. |
| 34 | Bell ring | `BellRingIcon` | Part Split · Hinge / Axle | Bell sways from crown with clapper lag |
| 35 | Book Check | `BookCheckIcon` | Compound Badge | Book tilts -4° as check draws |
| 36 | Book Minus | `BookMinusIcon` | Part Split · Draw & Settle | Book frame stays grounded while the cover minus bar draws and settles horizontally around (12, 10). |
| 37 | Book Open Check | `BookOpenCheckIcon` | Draw & Trace · Checkmark | Open book and spine remain grounded while the right-page checkmark draws left-to-right. |
| 38 | Book Plus | `BookPlusIcon` | Compound Emblem · 90° Detent | Book body stays anchored while the centered cover plus rotates 90° around its own center (12, 10). |
| 39 | Book X | `BookXIcon` | Draw & Trace · Cross Sequence | Book silhouette stays grounded while the two cover X strokes draw sequentially. |
| 40 | Bookmark Check | `BookmarkCheckIcon` | Draw & Trace · Checkmark | Bookmark ribbon remains anchored while the interior checkmark draws smoothly from left to right. |
| 41 | Bookmark Minus | `BookmarkMinusIcon` | Part Split · Draw & Settle | Bookmark ribbon stays grounded while the minus bar draws and settles around its center (12, 10). |
| 42 | Bookmark Plus | `BookmarkPlusIcon` | Compound Emblem · 90° Detent | Bookmark ribbon stays anchored while the centered plus rotates 90° around (12, 10). |
| 43 | Bookmark X | `BookmarkXIcon` | Draw & Trace · Cross Sequence | Bookmark ribbon stays anchored while the two interior X strokes draw sequentially. |
| 44 | Bot Check | `BotCheckIcon` | Compound Badge · Draw & Blink | Bot head stays anchored while the bottom-right check draws cleanly and the eyes perform an affirmative blink. |
| 45 | Bot Minus | `BotMinusIcon` | Compound Badge · In-Place Settle | Bot head remains grounded while the bottom-right minus badge draws and settles around its own center (19, 19). |
| 46 | Bot Plus | `BotPlusIcon` | Compound Badge · 90° Detent | Bot head remains grounded while the bottom-right plus badge rotates 90° around its own center (19, 19). |
| 47 | Bot X | `BotXIcon` | Compound Badge · Cross Sequence | Bot head stays anchored while the bottom-right X strokes draw in sequence. |
| 48 | Briefcase Plus | `BriefcasePlusIcon` | Compound Badge | Briefcase host stays anchored while the corner plus badge turns cleanly by 90° around its own center (19, 17). |
| 49 | Bug X | `BugXIcon` | Compound Badge | The bug body stays stationary while the two corner cross strokes draw sequentially from 25% to full length. |
| 50 | Building Complex Plus | `BuildingComplexPlusIcon` | Compound Badge | The building complex remains anchored while the corner plus badge scales gently around (19, 19) as its two strokes draw in sequence. |
| 51 | Calendar Check | `CalendarCheckIcon` | Draw & Trace | The calendar frame stays grounded while the top rings lift subtly and the centered checkmark draws smoothly from left to right. |
| 52 | Calendar Minus | `CalendarMinusIcon` | Compound Badge | The calendar frame stays anchored while the top rings lift subtly and the corner minus stroke draws and widens briefly around (19, 18). |
| 53 | Calendar Plus | `CalendarPlusIcon` | Draw & Trace | Plus turns 90° detent |
| 54 | Calendar X | `CalendarXIcon` | Compound Badge · Draw & Trace | Calendar frame, header, and rings stay stationary while both cross strokes draw cleanly in sequence. |
| 55 | Chart Line | `ChartLineIcon` | Draw & Trace | L-frame axes remain stationary while the plotted line traces cleanly left-to-right via pathLength. |
| 56 | Check Check | `CheckCheckIcon` | Compound Badge | Staggered dual stroke draw |
| 57 | Check Line | `CheckLineIcon` | Draw & Trace | The underline rule stays anchored while the checkmark draws continuously left-to-right above it. |
| 58 | Circle Check | `CircleCheckIcon` | Draw & Trace | Grounded ring, checkmark draw |
| 59 | Circle Check Big | `CircleCheckBigIcon` | Draw & Trace | The open outer ring stays anchored while the oversized checkmark draws smoothly from left to right. |
| 60 | Circle Dashed Check | `CircleDashedCheckIcon` | Compound Badge | Dashed ring turns, check draws |
| 61 | Circle Dot | `CircleDotIcon` | Part Split · Target Pulse | The outer ring remains grounded while the center target dot pulses cleanly around (12, 12). |
| 62 | Circle Dot Dashed | `CircleDotDashedIcon` | Mechanical Axle | The outer dashed ring rotates a 45-degree detent around (12, 12) while the center dot gives a subtle lock-on pulse. |
| 63 | Circle Fading Check | `CircleFadingCheckIcon` | Draw & Trace | The segmented fading circle stays grounded while the inner checkmark draws cleanly in place. |
| 64 | Circle Fading Plus | `CircleFadingPlusIcon` | Mechanical Axle | The segmented fading outer ring stays anchored while the centered plus sign rotates one crisp 90-degree detent around (12, 12). |
| 65 | Circle Letter X | `CircleLetterXIcon` | Part Split · Sequential Stroke | Outer circle stays anchored while the two diagonal X strokes cross sequentially. |
| 66 | Circle Minus | `CircleMinusIcon` | Mechanical Detent | Outer circle stays anchored while the minus bar compresses and snaps back across center. |
| 67 | Circle Plus | `CirclePlusIcon` | Mechanical Axle | Outer circle stays stationary while only the inner plus cross turns a crisp 90° mechanical detent around its center. |
| 68 | Circle X | `CircleXIcon` | Draw & Trace | Outer circle stays grounded while the two cross strokes draw sequentially inside. |
| 69 | Clipboard Check | `ClipboardCheckIcon` | Compound Badge | Clip lifts as checkmark draws left-to-right. |
| 70 | Clipboard Minus | `ClipboardMinusIcon` | Part Split · Draw | Clipboard clip and board outline stay stationary while the inner minus bar draws crisply left-to-right. |
| 71 | Clipboard Pen Line | `ClipboardPenLineIcon` | Part Split · Write & Trace | Clipboard frame and clip remain stationary while the written line draws in and the pen scribes around its nib pivot. |
| 72 | Clipboard Plus | `ClipboardPlusIcon` | Mechanical Axle · Detent | Clipboard clip and board stay anchored while the centered plus rotates 90° around its own midpoint (12, 14). |
| 73 | Clipboard X | `ClipboardXIcon` | Compound Badge | Staggered cross stroke draw |
| 74 | Clock Check | `ClockCheckIcon` | Compound Badge · Draw & Trace | Dial arc stays anchored while hands tick around (12, 12) and the corner checkmark draws cleanly around (19, 19). |
| 75 | Clock Plus | `ClockPlusIcon` | Compound Badge · Mechanical Axle | Dial arc stays anchored while hands tick around (12, 12) and the corner plus badge rotates 90° around its own center (19, 19). |
| 76 | Clock X | `ClockXIcon` | Compound Badge · Draw & Trace | Dial arc stays anchored while hands tick around (12, 12) and the corner X strokes draw sequentially in place. |
| 77 | Cloud Check | `CloudCheckIcon` | Compound Badge · Draw & Trace | Cloud silhouette remains stationary while the checkmark draws cleanly and latches around its own center (13, 17.75). |
| 78 | Columns 2 Plus Left | `Columns2PlusLeftIcon` | Compound Badge | The outer frame holds still while the center column divider shifts right and the isolated left plus badge draws around (5, 12). |
| 79 | Columns 2 Plus Right | `Columns2PlusRightIcon` | Draw & Trace | Plus glyph turns 90 degrees |
| 80 | Copy Check | `CopyCheckIcon` | Compound Badge | Back sheet shifts, check draws |
| 81 | Copy Minus | `CopyMinusIcon` | Part Split · Sheet & Badge | Back sheet separates up-left while the front sheet settles down-right and the inner minus stroke draws across. |
| 82 | Copy Plus | `CopyPlusIcon` | Part Split · Sheet & Badge | Back sheet separates up-left while the front sheet settles down-right and the inner plus turns 90° around its own center. |
| 83 | Copy X | `CopyXIcon` | Part Split · Sheet & Badge | Back sheet separates up-left while the front sheet settles down-right and both inner X strokes draw sequentially. |
| 84 | Database Check | `DatabaseCheckIcon` | Compound Badge | Database cylinder stays anchored while the corner checkmark draws left-to-right with pathLength around its own center (19, 19). |
| 85 | Database Minus | `DatabaseMinusIcon` | Compound Badge | Database cylinder stays anchored while the corner minus stroke draws and settles around its own center (19, 19). |
| 86 | Database Plus | `DatabasePlusIcon` | Compound Badge | Database cylinder stays anchored while the corner plus strokes draw sequentially around their own center (19, 19). |
| 87 | Database X | `DatabaseXIcon` | Compound Badge | Database cylinder stays anchored while the two corner X strokes draw sequentially with pathLength. |
| 88 | Diamond Minus | `DiamondMinusIcon` | Compound Badge | Diamond pulses, minus compresses |
| 89 | Diamond Plus | `DiamondPlusIcon` | Mechanical Axle | Outer diamond frame stays anchored while the interior plus turns by a crisp 90° mechanical detent around (12, 12). |
| 90 | Face Slightly Smiling Plus | `FaceSlightlySmilingPlusIcon` | Compound Badge | Face outline stays grounded while the eyes crinkle into a smile and the corner plus turns 90° around its own center. |
| 91 | File Check | `FileCheckIcon` | Draw & Trace | Checkmark draws left-to-right on the page. |
| 92 | File Minus | `FileMinusIcon` | Draw & Trace | File frame and folded corner stay anchored while the minus bar draws across and settles at (12, 15). |
| 93 | File Pen Line | `FilePenLineIcon` | Compound Badge | Pen glides, line extends |
| 94 | File Plus | `FilePlusIcon` | Mechanical Axle | Plus glyph rotates a crisp 90° detent. |
| 95 | File X | `FileXIcon` | Draw & Trace | Keeps the document frame and fold anchored while the two centered X strokes draw cleanly in sequence. |
| 96 | Flag Triangle Left | `FlagTriangleLeftIcon` | Hoist & Flutter | Anchors the right flagpole statically while the triangular pennant ripples from its hoist line at x=18. |
| 97 | Flag Triangle Right | `FlagTriangleRightIcon` | Hoist & Flutter | Anchors the left flagpole statically while the triangular pennant ripples from its hoist line at x=6. |
| 98 | Folder Check | `FolderCheckIcon` | Draw & Trace · Checkmark | The folder shell remains stationary while the interior checkmark draws left-to-right with a crisp scale confirmation. |
| 99 | Folder Dot | `FolderDotIcon` | Part Split · Beacon Pulse | The folder shell remains stationary while the interior status dot pulses cleanly in place around its own center (12, 13). |
| 100 | Folder Minus | `FolderMinusIcon` | Part Split · Stroke Pulse | The folder shell remains stationary while the interior minus bar draws outward symmetrically from its center (12, 13). |
| 101 | Folder Open Dot | `FolderOpenDotIcon` | Part Split · Beacon Pulse | The open folder shell stays grounded while the front status dot pulses crisply around its own center (14, 15). |
| 102 | Folder Plus | `FolderPlusIcon` | Mechanical Axle · 90° Detent | The folder shell stays grounded while the interior plus cross turns a crisp 90° detent around its center (12, 13). |
| 103 | Folder X | `FolderXIcon` | Draw & Trace · Sequential Cross | The folder body remains stationary while the two cross strokes draw sequentially inside it. |
| 104 | Funnel Plus | `FunnelPlusIcon` | Compound Badge · Corner Plus | The funnel body stays stationary while the isolated corner plus rotates 90° around its own center (19, 6). |
| 105 | Funnel X | `FunnelXIcon` | Compound Badge · Corner Cross | The funnel silhouette remains anchored while both strokes of the corner × draw cleanly in sequence. |
| 106 | Globe Check | `GlobeCheckIcon` | Compound Badge | Keeps the globe anchored while the top-right checkmark draws left-to-right and settles around its own center. |
| 107 | Globe Plus | `GlobePlusIcon` | Compound Badge | Keeps the globe anchored while the top-right plus badge rotates a crisp 90-degree detent around its own center. |
| 108 | Globe X | `GlobeXIcon` | Compound Badge | Keeps the globe anchored while the top-right X badge strokes draw sequentially and settle around their own center. |
| 109 | Graph Ring | `GraphRingIcon` | Part Split · Signal Wave | Three topology nodes stay anchored while the three connecting arcs trace sequentially around the ring. |
| 110 | Grid 2x 2 Check | `Grid2x2CheckIcon` | Compound Badge | 2x2 grid host stays anchored while the bottom-right checkmark draws left-to-right around its own center (19, 19). |
| 111 | Grid 2x 2 X | `Grid2x2XIcon` | Compound Badge | 2x2 grid host stays static while both strokes of the corner X badge draw sequentially around (19, 19). |
| 112 | Grid 2x2 Plus | `Grid2x2PlusIcon` | Compound Badge | Plus rotates 90 degrees as grid settles gently |
| 113 | Heart Minus | `HeartMinusIcon` | Compound Badge · Corner Minus | The heart silhouette stays anchored while the isolated corner minus badge draws and pulses around its own center (18, 15). |
| 114 | Heart Plus | `HeartPlusIcon` | Compound Badge | Heart silhouette stays anchored while the bottom-right plus badge draws sequentially and pulses around its own center (18, 15). |
| 115 | Heart X | `HeartXIcon` | Compound Badge | Heart silhouette stays stationary while both diagonal cross strokes draw sequentially around badge center (18, 15). |
| 116 | Help Circle | `HelpCircleIcon` | Part Split · Hinge / Axle | Question curve gentle tilt |
| 117 | House Plus | `HousePlusIcon` | Compound Badge | Plus rotates 90 degrees as the doorway settles |
| 118 | House Plus Center | `HousePlusCenterIcon` | Mechanical Axle | House silhouette stays grounded while the centered plus rotates through a 90-degree detent around (12, 13). |
| 119 | Image Minus | `ImageMinusIcon` | Compound Badge | Image frame stays anchored while the top-right minus stroke draws and pulses around its own center. |
| 120 | Image Plus | `ImagePlusIcon` | Compound Badge | Image frame stays stationary while the top-right plus badge turns a crisp 90° detent around its own center. |
| 121 | Key Square | `KeySquareIcon` | Mechanical Axle | Key pivots around its blade tip in the keyhole while the bow grip slash traces cleanly. |
| 122 | Laptop Minimal Check | `LaptopMinimalCheckIcon` | Compound Badge · Screen Draw | Laptop screen and desk base remain anchored while the verification checkmark draws cleanly left-to-right inside the display. |
| 123 | Laptop Minimal X | `LaptopMinimalXIcon` | Compound Badge · Screen Draw | Laptop screen and desk base stay anchored while the two cross strokes draw sequentially inside the screen. |
| 124 | Layers Minus | `LayersMinusIcon` | Compound Badge | Stacked layers remain stationary while the isolated corner minus stroke draws cleanly and pulses slightly around its own center (19, 17). |
| 125 | Layers Plus | `LayersPlusIcon` | Compound Badge | Stacked layers remain anchored while the isolated corner plus badge rotates one crisp 90-degree detent around its own center (19, 17). |
| 126 | Layout Grid | `LayoutGridIcon` | Part Split | Four grid tiles spread gently with crisp stagger |
| 127 | Layout Grid Circles | `LayoutGridCirclesIcon` | Part Split · Staggered Pulse | Anchors the top-left circle while the remaining three grid circles pulse sequentially around their own centers. |
| 128 | Layout Grid Plus | `LayoutGridPlusIcon` | Compound Badge | Keeps all three grid tiles anchored while the corner plus badge draws and pulses subtly around its own center (18, 18). |
| 129 | Letter X | `LetterXIcon` | Part Split · Draw & Trace | The two diagonal strokes write sequentially so the crossing slash intersects cleanly after the first. |
| 130 | Line Dot Bottom Vertical | `LineDotBottomVerticalIcon` | Part Split · Signal Wave | The vertical stem traces smoothly downward into the bottom endpoint node, which pulses gently in place upon arrival. |
| 131 | Line Dot Left Horizontal | `LineDotLeftHorizontalIcon` | Part Split · Signal Wave | The left endpoint node pulses in place as the horizontal stem traces smoothly rightward from its contact point. |
| 132 | Line Dot Right Horizontal | `LineDotRightHorizontalIcon` | Part Split · Signal Wave | The horizontal stem draws smoothly rightward into the endpoint node, which lands with a clean in-place pulse. |
| 133 | Line Dot Top Vertical | `LineDotTopVerticalIcon` | Part Split · Signal Wave | The top endpoint node pulses in place as the vertical stem extends smoothly downward from it. |
| 134 | List Check | `ListCheckIcon` | Compound Badge | Lines stagger right as checkmark enlarges cleanly |
| 135 | List Filter Plus | `ListFilterPlusIcon` | Compound Badge | The three centered filter bars remain anchored while the upright top-right plus badge draws sequentially with a restrained scale pulse. |
| 136 | List Minus | `ListMinusIcon` | Compound Badge | The three list rows remain stationary while the right-side minus stroke draws and pulses horizontally around its own center. |
| 137 | List Plus | `ListPlusIcon` | Compound Badge | The three list rows stay anchored while the upright plus badge draws sequentially across both arms with a subtle in-place scale pulse. |
| 138 | List X | `ListXIcon` | Compound Badge | The three list rows stay anchored while the upright X badge sketches sequentially across both diagonals with a gentle in-place scale pulse. |
| 139 | Loader Circle | `LoaderCircleIcon` | Mechanical Axle | The open spinner arc rotates one clean 360-degree clockwise turn around its exact geometric center (12, 12). |
| 140 | Mail Check | `MailCheckIcon` | Compound Badge | Envelope body and flap stay anchored while the corner checkmark draws left-to-right with a soft scale settle on (19, 19). |
| 141 | Mail Dot | `MailDotIcon` | Compound Badge | Envelope body and flap stay anchored while the corner notification dot pulses cleanly in place around (19, 7). |
| 142 | Mail Minus | `MailMinusIcon` | Compound Badge | Flap lifts subtly as the minus stroke steadies |
| 143 | Mail Plus | `MailPlusIcon` | Compound Badge | Envelope body and flap stay anchored while the upright corner plus draws sequentially with a gentle pulse on (19, 19). |
| 144 | Mail X | `MailXIcon` | Compound Badge | Envelope body and flap stay anchored while the upright corner cross draws both strokes sequentially with a subtle pulse on (19, 19). |
| 145 | Map Minus | `MapMinusIcon` | Compound Badge | Map panels and fold lines stay anchored while the corner minus bar draws smoothly with a crisp scaleX pulse on (18, 18). |
| 146 | Map Plus | `MapPlusIcon` | Compound Badge | The folded map outline and crease lines remain anchored while the upright corner plus draws sequentially with a restrained pulse around (18, 18). |
| 147 | Message circle | `MessageCircleIcon` | Mechanical Axle | Round bubble lifts from its tail corner |
| 148 | Message Circle Check | `MessageCircleCheckIcon` | Draw & Trace | The speech bubble stays anchored while the interior checkmark draws cleanly along its path with a subtle acknowledgement pulse around (12, 11.75). |
| 149 | Message Circle Dashed | `MessageCircleDashedIcon` | Dashed / Signal | The speech-bubble tail stays anchored while alternating outer dash segments ripple subtly around the perimeter. |
| 150 | Message Circle Dashed Check | `MessageCircleDashedCheckIcon` | Draw / Confirm | The dashed circle and tail stay calm with a soft perimeter pulse while the interior checkmark draws smoothly in place. |
| 151 | Message Circle Exclamation Point | `MessageCircleExclamationPointIcon` | Alert / Attention | The speech bubble stays anchored while the exclamation stem draws downward and the dot pops with a short causal beat. |
| 152 | Message Circle More | `MessageCircleMoreIcon` | Directional Gesture | Typing dots ripple upward in left-to-right sequence |
| 153 | Message Circle Off | `MessageCircleOffIcon` | Off / Slash | The split speech-bubble arcs dim softly to 0.78 opacity while the diagonal slash draws cleanly top-left to bottom-right. |
| 154 | Message Circle Plus | `MessageCirclePlusIcon` | Compound Badge | The speech bubble stays grounded while the upright interior plus draws sequentially with a restrained pulse around (12, 12). |
| 155 | Message Circle Question Mark | `MessageCircleQuestionMarkIcon` | Alert / Attention | The speech bubble stays anchored while the question curve draws and lifts subtly before its dot pops below. |
| 156 | Message Circle Text | `MessageCircleTextIcon` | Staggered Draw | The speech bubble stays anchored while the three interior text lines draw cleanly from top to bottom with a subtle causal stagger. |
| 157 | Message Circle X | `MessageCircleXIcon` | Compound Badge | The speech bubble stays grounded while the upright interior X draws both diagonal strokes sequentially with a restrained pulse. |
| 158 | Message square | `MessageSquareIcon` | Mechanical Axle | Bubble lifts with subtle tail-pivot tilt |
| 159 | Message Square Check | `MessageSquareCheckIcon` | Draw / Confirm | The square speech bubble stays anchored while the interior checkmark draws left-to-right with a soft scale settle around (12, 11). |
| 160 | Message Square Dashed | `MessageSquareDashedIcon` | Dashed / Signal | The bubble tail corner stays anchored while alternating perimeter dashes ripple softly around the frame. |
| 161 | Message Square Diff | `MessageSquareDiffIcon` | Compound Badge | The square bubble stays anchored while the upright plus bars draw first and the minus bar below follows with a short beat. |
| 162 | Message Square Dot | `MessageSquareDotIcon` | Compound Badge | The square bubble stays anchored while the top-right notification dot pulses smoothly around its own center (19, 6). |
| 163 | Message Square Exclamation Point | `MessageSquareExclamationPointIcon` | Alert / Attention | The square bubble stays anchored while the exclamation stem draws downward and the dot pops with a short causal beat. |
| 164 | Message Square More | `MessageSquareMoreIcon` | Directional Gesture | Typing dots ripple upward in left-to-right sequence |
| 165 | Message Square Off | `MessageSquareOffIcon` | Off / Slash | The split square bubble dims softly to 0.78 opacity while the diagonal slash draws cleanly top-left to bottom-right. |
| 166 | Message Square Plus | `MessageSquarePlusIcon` | Compound Badge | The square bubble stays grounded while the upright interior plus draws sequentially with a restrained pulse around (12, 11). |
| 167 | Message Square Quote | `MessageSquareQuoteIcon` | Staggered Draw | The square bubble stays anchored while the left and right quotation marks give a gentle staggered lift and draw. |
| 168 | Message Square Text | `MessageSquareTextIcon` | Staggered Draw | The square bubble stays anchored while the three interior text lines draw cleanly from top to bottom with a subtle causal stagger. |
| 169 | Message Square X | `MessageSquareXIcon` | Compound Badge | The square bubble stays grounded while the upright interior X draws both diagonal strokes sequentially with a restrained pulse. |
| 170 | Messages Circle | `MessagesCircleIcon` | Part Split | Paired chat bubbles separate softly outward |
| 171 | Messages square | `MessagesSquareIcon` | Part Split | Front and back bubbles gently separate |
| 172 | Monitor Check | `MonitorCheckIcon` | Directional Gesture | Checkmark lifts into crisp emphasis on the screen |
| 173 | Monitor Dot | `MonitorDotIcon` | Compound Badge | The monitor outline and stand stay anchored while the top-right notification dot pulses smoothly around its exact center (19, 6). |
| 174 | Monitor X | `MonitorXIcon` | Compound Badge | The monitor frame and stand stay grounded while the upright interior X draws both diagonal strokes sequentially with a subtle pulse. |
| 175 | Mute | `VolumeXIcon` | Compound Badge | Cross snaps cleanly with subtle cone recoil. |
| 176 | Notebook Dot | `NotebookDotIcon` | Compound Badge | The spiral notebook stays grounded while the top-right notification dot pulses smoothly around its exact center (18, 5). |
| 177 | Octagon Minus | `OctagonMinusIcon` | Compound Badge | The octagon frame stays grounded while the horizontal minus bar draws cleanly across and pulses subtly around (12, 12). |
| 178 | Octagon X | `OctagonXIcon` | Compound Badge | The octagon frame stays grounded while the upright interior X draws both diagonal strokes sequentially with a restrained pulse. |
| 179 | Package Check | `PackageCheckIcon` | Compound Badge | The isometric package stays grounded while the corner checkmark draws cleanly left-to-right with a soft scale settle around (19, 17). |
| 180 | Package Minus | `PackageMinusIcon` | Compound Badge | The isometric package stays grounded while the corner minus bar draws across and pulses gently around (19, 17). |
| 181 | Package Plus | `PackagePlusIcon` | Compound Badge | Plus strokes draw cleanly beside anchored box. |
| 182 | Package X | `PackageXIcon` | Compound Badge | The isometric package stays grounded while the upright corner X draws both diagonal strokes sequentially with a restrained pulse. |
| 183 | Pen Line | `PenLineIcon` | Mechanical Axle | The pen rocks subtly from its nib tip (2.5, 21.5) while the ruled underline draws cleanly left-to-right. |
| 184 | Pencil Line | `PencilLineIcon` | Mechanical Axle | The pencil pivots delicately around its sharpened tip (2.5, 21.5) while the ruled line draws smoothly left-to-right. |
| 185 | Printer Check | `PrinterCheckIcon` | Compound check draw-on | Printer body stays anchored while the bottom-right checkmark draws cleanly left-to-right. |
| 186 | Printer X | `PrinterXIcon` | Compound Badge | Sheet nudges down as cancel cross draws in. |
| 187 | Rectangle Circle | `RectangleCircleIcon` | Multi-part geometric shift | The rectangle stays anchored while the overlapping circle shifts gently rightward and settles. |
| 188 | Rectangle Horizontal Plus | `RectangleHorizontalPlusIcon` | Compound interior cross-draw | Outer rectangle anchors while the centered plus draws cleanly without rotating. |
| 189 | Redo Dot | `RedoDotIcon` | Multi-part arc trace + dot settle | The redo arc traces forward into its locked arrowhead while the anchor dot pulses softly. |
| 190 | Refresh CCW Dot | `RefreshCcwDotIcon` | Part Split · Hinge / Axle | Arrows turn -120° CCW detent around center dot. |
| 191 | Rotate Ccw Square | `RotateCcwSquareIcon` | Multi-part frame CCW turn | The square and its CCW arrow turn cleanly together through one crisp -12° detent. |
| 192 | Rotate Cw Square | `RotateCwSquareIcon` | Multi-part arrow advance | Frame anchors while the top CW arrow nudges smoothly rightward along its edge. |
| 193 | Rows 2 Plus Bottom | `Rows2PlusBottomIcon` | Compound bottom cross-draw | Grid rows stay anchored while the bottom edge plus sign draws upright in place. |
| 194 | Rows 2 Plus Top | `Rows2PlusTopIcon` | Compound top cross-draw | Grid rows stay anchored while the top edge plus sign draws upright in place. |
| 195 | Ruler Dimension Line | `RulerDimensionLineIcon` | Multi-part measurement draw | The ruler anchors below while the dimension line draws across the span between both end ticks. |
| 196 | Save Check | `SaveCheckIcon` | Compound check draw-on | Floppy disk stays anchored while the bottom-right checkmark draws cleanly left-to-right. |
| 197 | Save Plus | `SavePlusIcon` | Compound Badge | Shutter presses down as plus strokes draw in. |
| 198 | Scan Line | `ScanLineIcon` | Multi-part Scan | Viewfinder corners stay fixed while the horizontal laser bar sweeps down, back up, and settles cleanly at center. |
| 199 | Scan Square | `ScanSquareIcon` | Multi-part Focus | Viewfinder brackets tighten subtly inward while the target square locks in with a calm scale emphasis. |
| 200 | Scissors Line Dashed | `ScissorsLineDashedIcon` | Multi-part Mechanical | Both scissor blades pivot cleanly in opposite snip motions around their center crossing while the cut dashes ripple right. |
| 201 | Search Check | `SearchCheckIcon` | Multi-part Inspect | Magnifying glass makes a subtle settle while the interior checkmark draws cleanly left-to-right. |
| 202 | Search Plus | `SearchPlusIcon` | Multi-part Badge | Magnifying glass stays anchored while the upright upper-right plus badge draws sequentially in place around (18, 6). |
| 203 | Search X | `SearchXIcon` | Multi-part Badge | Magnifying glass stays anchored while both interior X strokes remain upright and draw sequentially across the lens. |
| 204 | Server Plus | `ServerPlusIcon` | Multi-part Badge | Server racks stay anchored while the upright right-side plus badge draws sequentially in place around (19, 12). |
| 205 | Shield check | `ShieldCheckIcon` | Compound Badge | Checkmark draws inside firm shield |
| 206 | Shield Minus | `ShieldMinusIcon` | Multi-part Badge | Shield holds steady while the horizontal minus bar draws cleanly left-to-right across the center. |
| 207 | Shield Plus | `ShieldPlusIcon` | Multi-part Badge | Shield stays anchored while the upright interior plus cross draws sequentially and pops softly at (12, 12). |
| 208 | Shield X | `ShieldXIcon` | Multi-part Badge | Shield stays anchored while both interior X strokes remain upright and draw sequentially across the center. |
| 209 | Spell Check | `SpellCheckIcon` | Multi-part Draw | Letter A stays anchored while the confirmation checkmark draws smoothly left-to-right. |
| 210 | Square Asterisk | `SquareAsteriskIcon` | Multi-part Emphasis | Square frame stays anchored while the interior asterisk pulses and draws its three rays sequentially. |
| 211 | Square Check | `SquareCheckIcon` | Multi-part Draw | Square frame stays anchored while the interior checkmark draws cleanly left-to-right. |
| 212 | Square Check Big | `SquareCheckBigIcon` | Multi-part Draw | Open square frame stays anchored while the oversized checkmark draws cleanly left-to-right. |
| 213 | Square Dashed Plus | `SquareDashedPlusIcon` | Multi-part Badge | Dashed frame stays anchored while the upright interior plus cross draws sequentially and pops softly at (12, 12). |
| 214 | Square Dashed X | `SquareDashedXIcon` | Multi-part Badge | Dashed frame stays anchored while both interior X strokes remain upright and draw sequentially. |
| 215 | Square Dot | `SquareDotIcon` | Multi-part Pulse | Square frame stays anchored while the centered dot gives a crisp restrained pulse. |
| 216 | Square Kanban Plus | `SquareKanbanPlusIcon` | Multi-part Badge | Kanban columns stay anchored while the upright corner plus badge draws sequentially around (18, 18). |
| 217 | Square Letter X | `SquareLetterXIcon` | Multi-part Draw | Square frame stays anchored while both X diagonals draw in crisp sequence. |
| 218 | Square Minus | `SquareMinusIcon` | Multi-part Draw | Square frame stays anchored while the minus bar draws crisply across center. |
| 219 | Square Plus | `SquarePlusIcon` | Multi-part Badge | Square frame stays anchored while the upright plus cross draws in sequence with a gentle pop. |
| 220 | Square Square | `SquareSquareIcon` | Multi-part Pulse | Outer square stays anchored while the inner square pulses cleanly around center. |
| 221 | Square X | `SquareXIcon` | Multi-part Badge | Square frame stays anchored while both upright X diagonals draw crisply in sequence. |
| 222 | Star Check | `StarCheckIcon` | Compound Badge | Star tilts -8° as check draws smoothly |
| 223 | Star Minus | `StarMinusIcon` | Multi-part Badge | Star body stays anchored while the corner minus bar draws cleanly in place. |
| 224 | Star Plus | `StarPlusIcon` | Multi-part Badge | Star body stays anchored while the corner plus draws upright with a subtle in-place pop. |
| 225 | Star X | `StarXIcon` | Multi-part Badge | Star body stays anchored while both corner X strokes draw upright in sequence. |
| 226 | Stroke Line Cap Butt | `StrokeLineCapButtIcon` | Multi-part Signal | Cap outline stays anchored while the dashed centerline pulses smoothly left to right. |
| 227 | Stroke Line Cap Round | `StrokeLineCapRoundIcon` | Multi-part Signal | Round cap outline stays anchored while the centerline dashes pulse left to right. |
| 228 | Stroke Line Cap Square | `StrokeLineCapSquareIcon` | Part Split | Dash segments advance +2px staggered in sequence |
| 229 | Stroke Line Join Bevel | `StrokeLineJoinBevelIcon` | Multi-part Draw | Guide corner stays anchored while the bevel outer path traces cleanly around the turn. |
| 230 | Stroke Line Join Miter | `StrokeLineJoinMiterIcon` | Multi-part Draw | Guide corner stays anchored while the miter outer path traces cleanly around the turn. |
| 231 | Stroke Line Join Round | `StrokeLineJoinRoundIcon` | Multi-part Draw | Guide corner stays anchored while the rounded outer path traces cleanly around the turn. |
| 232 | Tag Plus | `TagPlusIcon` | Multi-part Badge | Tag body stays anchored while the corner plus draws upright with a subtle pop. |
| 233 | Tag X | `TagXIcon` | Multi-part Badge | Tag body stays anchored while both upright corner X strokes draw crisply in sequence. |
| 234 | Ticket Check | `TicketCheckIcon` | Multi-part Check | Ticket silhouette stays anchored while the checkmark draws cleanly inside. |
| 235 | Ticket Minus | `TicketMinusIcon` | Multi-part Badge | Ticket silhouette stays anchored while the minus bar draws cleanly inside. |
| 236 | Ticket Plus | `TicketPlusIcon` | Multi-part Badge | Ticket silhouette stays anchored while the upright plus cross draws in sequence. |
| 237 | Ticket X | `TicketXIcon` | badge-draw | Ticket silhouette anchors; both X cancel strokes draw sequentially in place upright |
| 238 | Undo Dot | `UndoDotIcon` | arc-trace | Undo arc traces leftward into its locked arrowhead while the anchor dot pulses at (12, 17) |
| 239 | User check | `UserCheckIcon` | Draw & Trace | Checkmark draws left-to-right beside user |
| 240 | User Minus | `UserMinusIcon` | badge-draw | User stays grounded while the right minus bar draws smoothly into place |
| 241 | User plus | `UserPlusIcon` | Mechanical Axle | Plus rotates one crisp quarter-turn detent |
| 242 | User Round Check | `UserRoundCheckIcon` | Compound Badge | User shifts -1.4px left as check draws smoothly |
| 243 | User Round Minus | `UserRoundMinusIcon` | badge-draw | Round user stays grounded while the minus bar draws cleanly into place |
| 244 | User Round Plus | `UserRoundPlusIcon` | Compound Badge | User shifts -1.4px left as plus turns 90° detent |
| 245 | User Round X | `UserRoundXIcon` | badge-draw | Round user anchors while both upright X cancel strokes draw sequentially in place |
| 246 | User X | `UserXIcon` | Compound Badge | Cross rotates crisply with slight scale |
| 247 | Vector Polygon | `VectorPolygonIcon` | stagger-draw | All four anchor vertices stay grounded as the four connecting polygon edges trace clockwise |
| 248 | Vector Square | `VectorSquareIcon` | stagger-draw | Four corner control points stay fixed while the four curved bezier sides draw clockwise |
| 249 | X Line Top | `XLineTopIcon` | path-draw | Top boundary bar anchors while both upright X strokes draw cleanly underneath in sequence |

### Brand & Social (49 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Amazon | `BrandAmazonIcon` | Brand / Tabler | Smile curve draws left-to-right into arrow tip |
| 2 | Android | `BrandAndroidIcon` | Brand / Tabler | Body anchors; both arms wave softly from shoulders |
| 3 | Anthropic | `BrandAnthropicIcon` | Brand / Tabler | A and diagonal stroke trace sequentially |
| 4 | Apple | `BrandAppleIcon` | Brand / Tabler | Anchored apple body; stem leaf sways at (12, 4) |
| 5 | Behance | `BrandBehanceIcon` | Brand / Tabler | Wordmark anchors; accent overbar draws cleanly |
| 6 | Bluesky | `BrandBlueskyIcon` | Brand / Tabler | Butterfly wings flap subtly while rising -1px |
| 7 | Chrome | `BrandChromeIcon` | Brand / Tabler | Lens segments turn 60° detent around (12, 12) |
| 8 | Discord | `BrandDiscordIcon` | Brand / Tabler | Headset rocks ±7° while eyes blink together |
| 9 | Docker | `BrandDockerIcon` | Brand / Tabler | Whale and containers glide +1.3px forward calmly |
| 10 | Dribbble | `BrandDribbbleIcon` | Brand / Tabler | Basketball rotates 36° detent around (12, 12) |
| 11 | Facebook | `BrandFacebookIcon` | Brand / Tabler | Draws F silhouette with slight lift |
| 12 | Figma | `BrandFigmaIcon` | Brand / Tabler | Left shapes anchor; right circle pops at (15, 12) |
| 13 | Firefox | `BrandFirefoxIcon` | Brand / Tabler | Fox tail swirls gently around (12, 12) |
| 14 | Framer | `BrandFramerIcon` | Brand / Tabler | Geometric mark traces smoothly with pathLength |
| 15 | GitHub | `BrandGithubIcon` | Brand / Tabler | Tail wags from (9, 19); body traces |
| 16 | GitLab | `BrandGitlabIcon` | Brand / Tabler | Continuous fox silhouette pathLength trace |
| 17 | Google | `BrandGoogleIcon` | Brand / Tabler | G arc traces smoothly with pathLength |
| 18 | Instagram | `BrandInstagramIcon` | Brand / Tabler | Anchored frame; lens pulses, flash dot pops |
| 19 | JavaScript | `BrandJavascriptIcon` | Brand / Tabler | Anchored shield; J and S draw sequentially |
| 20 | LinkedIn | `BrandLinkedinIcon` | Brand / Tabler | Anchored box; i-dot pops, in-glyph draws sequentially |
| 21 | Medium | `BrandMediumIcon` | Brand / Tabler | Anchored frame; M glyph traces smoothly |
| 22 | Meta | `BrandMetaIcon` | Brand / Tabler | Infinity loop traces smoothly with pathLength |
| 23 | Next.js | `BrandNextjsIcon` | Brand / Tabler | Circle and N trace sequentially with pathLength |
| 24 | Node.js | `BrandNodejsIcon` | Brand / Tabler | Hexagon anchors; inner S stroke draws cleanly |
| 25 | Notion | `BrandNotionIcon` | Brand / Tabler | Cube anchors; serif N traces cleanly with pathLength |
| 26 | OpenAI | `BrandOpenaiIcon` | Brand / Tabler | Hexagonal blossom turns 60° detent around (12, 12) |
| 27 | PayPal | `BrandPaypalIcon` | Brand / Tabler | Twin layered P strokes separate subtly and settle |
| 28 | Pinterest | `BrandPinterestIcon` | Brand / Tabler | Anchored disc; pin stem and loop trace in sequence |
| 29 | Python | `BrandPythonIcon` | Brand / Tabler | Both interlocking snakes trace in sequence |
| 30 | React | `BrandReactIcon` | Brand / Tabler | Orbits turn 60° detent around (12, 12); nucleus pulses |
| 31 | Reddit | `BrandRedditIcon` | Brand / Tabler | Head anchors; antenna swings gently around (12, 8) |
| 32 | Safari | `BrandSafariIcon` | Brand / Tabler | Compass bezel anchors; needle seeks around (12, 12) |
| 33 | Slack | `BrandSlackIcon` | Brand / Tabler | Hash rotates one crisp 90° detent around (12, 12) |
| 34 | Snapchat | `BrandSnapchatIcon` | Brand / Tabler | Ghost silhouette floats softly -1.4px and settles |
| 35 | Spotify | `BrandSpotifyIcon` | Brand / Tabler | Anchored disc; 3 sound waves ripple bottom-to-top |
| 36 | Stripe | `BrandStripeIcon` | Brand / Tabler | S contour traces cleanly with pathLength |
| 37 | Tailwind | `BrandTailwindIcon` | Brand / Tabler | Twin wind curves glide ±1.3px in opposing phase |
| 38 | Telegram | `BrandTelegramIcon` | Brand / Tabler | Paper plane glides upper-right and settles back |
| 39 | Threads | `BrandThreadsIcon` | Brand / Tabler | Continuous spiral traces smoothly with pathLength |
| 40 | TikTok | `BrandTiktokIcon` | Brand / Tabler | Music note rocks gently from lower base (12, 19) |
| 41 | Twitch | `BrandTwitchIcon` | Brand / Tabler | Bubble anchors; both eye bars blink vertically |
| 42 | Twitter | `BrandTwitterIcon` | Brand / Tabler | Bird lifts -1.6px with gentle -6° tilt |
| 43 | TypeScript | `BrandTypescriptIcon` | Brand / Tabler | Anchored tile; T and S draw sequentially |
| 44 | Vercel | `BrandVercelIcon` | Brand / Tabler | Triangle traces with subtle upward settle |
| 45 | VS Code | `BrandVscodeIcon` | Brand / Tabler | Right spine anchors; ribbon wings trace sequentially |
| 46 | WhatsApp | `BrandWhatsappIcon` | Brand / Tabler | Speech bubble anchors; handset rings subtly inside |
| 47 | Windows | `BrandWindowsIcon` | Brand / Tabler | Pane outline anchors; crossbars trace sequentially |
| 48 | X | `BrandXIcon` | Brand / Tabler | Ribbon and split diagonal strokes draw sequentially |
| 49 | YouTube | `BrandYoutubeIcon` | Brand / Tabler | Anchored screen; play button nudges +0.9px and pulses |
