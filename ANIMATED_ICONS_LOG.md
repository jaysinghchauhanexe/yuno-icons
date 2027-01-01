# Yuno Animated Icons — Choreography & Style Registry

> Living record of every animated icon in `yuno-icons` (`2,199` total Lucide-derived icons): which batches are thoughtfully hand-choreographed vs. pending decomposition, what style archetype each icon uses, and exactly how each part moves.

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

## 2. Batch Completion Tracker

**Thoughtfully Choreographed & Logged:** **1299 / 2,199** icons  
**Remaining Thoughtful Upgrade:** **900 / 2,199** icons (`Batch 3I` – `Batch 4G`)

| Batch / Module | File | Icons | Status | Notes |
| :--- | :--- | ---: | :--- | :--- |
| **Core (AnimatedIcons + AnimatedIconsMore)** | `app/animated/page.tsx` | 49 | [x] Complete | Hand-choreographed baseline |
| **Navigation & Actions** | `app/components/animated/AnimatedNavigation.tsx` | 50 | [x] Complete | Hand-choreographed baseline |
| **Media & Files** | `app/components/animated/AnimatedMediaFiles.tsx` | 50 | [x] Complete | Hand-choreographed baseline |
| **Communication & Users** | `app/components/animated/AnimatedCommUsers.tsx` | 50 | [x] Complete | Hand-choreographed baseline |
| **UI & System** | `app/components/animated/AnimatedUiSystem.tsx` | 50 | [x] Complete | Hand-choreographed baseline |
| **Batch 2A** | `app/components/animated/AnimatedBatch2A.tsx` | 50 | [x] Complete | Hand-choreographed baseline |
| **Batch 2B** | `app/components/animated/AnimatedBatch2B.tsx` | 50 | [x] Complete | Hand-choreographed baseline |
| **Batch 2C** | `app/components/animated/AnimatedBatch2C.tsx` | 50 | [x] Complete | Hand-choreographed baseline |
| **Batch 2D** | `app/components/animated/AnimatedBatch2D.tsx` | 50 | [x] Complete | Hand-choreographed baseline |
| **Batch 2E** | `app/components/animated/AnimatedBatch2E.tsx` | 50 | [x] Complete | Hand-choreographed baseline |
| **Batch 3A** | `app/components/animated/AnimatedBatch3A.tsx` | 100 | [x] Complete | Upgraded (73/100 multi-part sub-path decompositions) |
| **Batch 3B** | `app/components/animated/AnimatedBatch3B.tsx` | 100 | [x] Complete | Upgraded (63/100 multi-part sub-path decompositions) |
| **Batch 3C** | `app/components/animated/AnimatedBatch3C.tsx` | 100 | [x] Complete | Upgraded (83/100 multi-part sub-path decompositions) |
| **Batch 3D** | `app/components/animated/AnimatedBatch3D.tsx` | 100 | [x] Complete | Upgraded (62/100 multi-part sub-path decompositions) |
| **Batch 3E** | `app/components/animated/AnimatedBatch3E.tsx` | 100 | [x] Complete | Upgraded (70/100 multi-part sub-path decompositions) |
| **Batch 3F** | `app/components/animated/AnimatedBatch3F.tsx` | 100 | [x] Complete | Upgraded (66/100 multi-part sub-path decompositions) |
| **Batch 3G** | `app/components/animated/AnimatedBatch3G.tsx` | 100 | [x] Complete | Upgraded (55/100 multi-part sub-path decompositions) |
| **Batch 3H** | `app/components/animated/AnimatedBatch3H.tsx` | 100 | [x] Complete | Upgraded (66/100 multi-part sub-path decompositions) |
| **Batch 3I** | `app/components/animated/AnimatedBatch3I.tsx` | 100 | [ ] Pending | Needs sub-path decomposition & individual pass |
| **Batch 3J** | `app/components/animated/AnimatedBatch3J.tsx` | 100 | [ ] Pending | Needs sub-path decomposition & individual pass |
| **Batch 4A** | `app/components/animated/AnimatedBatch4A.tsx` | 100 | [ ] Pending | Needs sub-path decomposition & individual pass |
| **Batch 4B** | `app/components/animated/AnimatedBatch4B.tsx` | 100 | [ ] Pending | Needs sub-path decomposition & individual pass |
| **Batch 4C** | `app/components/animated/AnimatedBatch4C.tsx` | 100 | [ ] Pending | Needs sub-path decomposition & individual pass |
| **Batch 4D** | `app/components/animated/AnimatedBatch4D.tsx` | 100 | [ ] Pending | Needs sub-path decomposition & individual pass |
| **Batch 4E** | `app/components/animated/AnimatedBatch4E.tsx` | 100 | [ ] Pending | Needs sub-path decomposition & individual pass |
| **Batch 4F** | `app/components/animated/AnimatedBatch4F.tsx` | 100 | [ ] Pending | Needs sub-path decomposition & individual pass |
| **Batch 4G** | `app/components/animated/AnimatedBatch4G.tsx` | 100 | [ ] Pending | Needs sub-path decomposition & individual pass |

---

## 3. Detailed Per-Icon Log

### Batch 3A — Upgraded Thoughtful Pass (100 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | A Arrow Up | `AArrowUpIcon` | Part Split · Typography Scale | The upward arrow glides up along its stem (-2.6px) and returns while the letter A scales up from its baseline (6.5, 16). |
| 2 | A Large Small | `ALargeSmallIcon` | Part Split · Typography Scale | The large A expands from its baseline (6.5, 16) while the small A contracts from its baseline (18.5, 16) to accentuate size contrast. |
| 3 | Ad | `AdIcon` | Draw & Trace | The outer ad card frame stays anchored while the inner A and d glyphs trace sequentially with pathLength. |
| 4 | Air Vent | `AirVentIcon` | Part Split · Airflow | The vent casing stays fixed as the louver slat drops (+1.1px) and both air curls billow downward from the outlet. |
| 5 | Airplay | `AirplayIcon` | Part Split · Broadcast | The display bezel stays anchored while the cast triangle rises (-2.0px) into the screen opening. |
| 6 | Alarm Clock Check | `AlarmClockCheckIcon` | Draw & Trace | The clock body and legs stay grounded as the top bells tap upward and the inner checkmark draws left-to-right. |
| 7 | Alarm Clock Off | `AlarmClockOffIcon` | Off / Slash | The clock silhouette dims gently (0.75) while the diagonal slash draws cleanly across with pathLength. |
| 8 | Alarm Clock Plus | `AlarmClockPlusIcon` | Compound Badge · Draw | Clock ring and feet stay anchored; bells tap upward while interior + stays upright with sequential pathLength draw and subtle pulse at (12, 13). |
| 9 | Alarm Smoke | `AlarmSmokeIcon` | Part Split · Staggered Rise | The ceiling smoke detector housing stays anchored while the three smoke wisps rise toward the sensor with staggered wave timing. |
| 10 | Align Center Horizontal | `AlignCenterHorizontalIcon` | Part Split · Axis Alignment | The horizontal axis line stays anchored while top and bottom block halves converge inward (±1.6px) toward center with left-to-right stagger. |
| 11 | Align Center Vertical | `AlignCenterVerticalIcon` | Part Split · Axis Alignment | The vertical axis line stays anchored while left and right block halves converge inward (±1.6px) toward center with top-to-bottom stagger. |
| 12 | Align End Horizontal | `AlignEndHorizontalIcon` | Part Split · Axis Alignment | The bottom alignment rail stays fixed while both blocks drop downward (+2.2px) to meet it, staggered left-to-right. |
| 13 | Align End Vertical | `AlignEndVerticalIcon` | Part Split · Axis Alignment | The right alignment rail stays anchored while both horizontal bars slide rightward (+2.2px) to flush against it, staggered top-to-bottom. |
| 14 | Align Horizontal Distribute End | `AlignHorizontalDistributeEndIcon` | Part Split · Distribution Snap | The right-edge distribution guides stay anchored while both blocks pull back and snap flush against them, staggered left-to-right. |
| 15 | Align Horizontal Distribute Start | `AlignHorizontalDistributeStartIcon` | Part Split · Distribution Snap | The left-edge distribution guides stay anchored while both blocks pull right and snap flush against them, staggered left-to-right. |
| 16 | Align Horizontal Justify Center | `AlignHorizontalJustifyCenterIcon` | Part Split · Axis Alignment | The center vertical axis stays fixed while the left and right blocks slide inward (±2.0px) to pack toward center. |
| 17 | Align Horizontal Justify End | `AlignHorizontalJustifyEndIcon` | Part Split · Axis Alignment | The right boundary line stays anchored while both blocks slide rightward (+2.2px) to pack against it, right block leading. |
| 18 | Align Horizontal Justify Start | `AlignHorizontalJustifyStartIcon` | Part Split · Axis Alignment | The left boundary line stays anchored while both blocks slide leftward (-2.2px) to pack against it, left block leading. |
| 19 | Align Horizontal Space Around | `AlignHorizontalSpaceAroundIcon` | Part Split · Space Distribution | The outer horizontal bounds expand outward (±1.6px) while the centered block scales slightly (1.08) around (12, 12). |
| 20 | Align Horizontal Space Between | `AlignHorizontalSpaceBetweenIcon` | Part Split · Space Distribution | The left block with its rail shifts -1.5px and the right block with its rail shifts +1.5px to widen the space between them. |
| 21 | Align Start Vertical | `AlignStartVerticalIcon` | Part Split · Axis Alignment | The left alignment rail stays anchored while both horizontal bars slide leftward (-2.2px) to flush against it, staggered top-to-bottom. |
| 22 | Align Vertical Distribute Center | `AlignVerticalDistributeCenterIcon` | Part Split · Space Distribution | The horizontal center guide ticks remain anchored while the top and bottom bars separate vertically (±1.4px). |
| 23 | Align Vertical Distribute End | `AlignVerticalDistributeEndIcon` | Part Split · Distribution Snap | The bottom-edge distribution rails stay anchored while both bars lift and snap flush down onto them, staggered top-to-bottom. |
| 24 | Align Vertical Distribute Start | `AlignVerticalDistributeStartIcon` | Part Split · Distribution Snap | The top-edge distribution rails stay anchored while both bars drop and snap flush up onto them, staggered top-to-bottom. |
| 25 | Align Vertical Justify Center | `AlignVerticalJustifyCenterIcon` | Part Split · Axis Alignment | The center horizontal axis stays fixed while the top and bottom bars slide inward (±2.0px) to pack toward center. |
| 26 | Align Vertical Justify End | `AlignVerticalJustifyEndIcon` | Part Split · Alignment Rail | Bottom alignment rail stays fixed while both blocks settle downward toward it in staggered sequence. |
| 27 | Align Vertical Justify Start | `AlignVerticalJustifyStartIcon` | Part Split · Alignment Rail | Top alignment rail stays fixed while both blocks lift upward toward it in staggered sequence. |
| 28 | Align Vertical Space Between | `AlignVerticalSpaceBetweenIcon` | Part Split · Alignment Rail | Top and bottom rail-and-block pairs part outward in opposite directions to widen the gap between them. |
| 29 | Ambulance | `AmbulanceIcon` | Part Split · Vehicle Drive | Ambulance glides forward on grounded wheels while the cabin settles on suspension and the cross pulses at (8, 10). |
| 30 | Ampersand | `AmpersandIcon` | Draw & Trace | The calligraphic ampersand loop draws smoothly followed by the horizontal crossbar trace. |
| 31 | Ampersands | `AmpersandsIcon` | Draw & Trace | Both ampersands trace in left-to-right sequence with a subtle emphasis around each glyph's own center. |
| 32 | Amphora | `AmphoraIcon` | Mechanical Axle | The flat pedestal base remains anchored at y=22 while the vessel and handles rock softly around their base contact. |
| 33 | Angle | `AngleIcon` | Draw & Trace | The L-shaped axes stay anchored while the measurement arc sweeps across from the vertical arm to the baseline. |
| 34 | Antenna | `AntennaIcon` | Part Split · Signal Wave | The mast and horizontal crossbar remain grounded while the four angled elements pulse in a left-to-right signal wave. |
| 35 | App Window Mac | `AppWindowMacIcon` | Part Split · Stagger Cascade | The window frame stays grounded while the three header dots ripple upward left-to-right in a crisp cascade. |
| 36 | App Window Mac Minus | `AppWindowMacMinusIcon` | Compound Badge | The window silhouette and dots stay static while the corner minus stroke draws and snaps at its own (19, 17) center. |
| 37 | App Window Mac Plus | `AppWindowMacPlusIcon` | Compound Badge | The window frame and header dots stay anchored while the corner plus turns 90° around its own (19, 17) center. |
| 38 | App Window Mac X | `AppWindowMacXIcon` | Compound Badge | The window frame and dots stay fixed while the two corner X strokes draw sequentially. |
| 39 | App Window Minus | `AppWindowMinusIcon` | Compound Badge | The browser window and header tabs stay grounded while the corner minus stroke draws at its own (19, 17) center. |
| 40 | App Window Plus | `AppWindowPlusIcon` | Compound Badge | The browser window and header tabs remain fixed while the corner plus rotates 90° around its own (19, 17) center. |
| 41 | Apple | `AppleIcon` | Part Split · Hinge & Frame | The apple rocks gently on its resting base while the stem springs around its top dimple socket. |
| 42 | Archive Arrow Down | `ArchiveArrowDownIcon` | Transfer Glide | The archive walls stay anchored while the arrow deposits downward through the clipped interior and re-enters beneath the lid. |
| 43 | Archive Arrow Up | `ArchiveArrowUpIcon` | Transfer Glide | The archive walls remain anchored while the lid lifts slightly and the arrow exits upward through the clipped slot before returning from below. |
| 44 | Archive X | `ArchiveXIcon` | Compound Badge | The archive body stays fixed while the lid settles softly and both inner cross strokes draw in sequence. |
| 45 | Armchair | `ArmchairIcon` | Part Split · Cushion & Frame | Both legs stay planted on the floor while the seat cushion and backrest compress downward with a slight cushion lag. |
| 46 | Armenian Dram | `ArmenianDramIcon` | Draw & Trace | The arched dram stem draws first, followed by both horizontal currency bars stroking across in sequence. |
| 47 | Arrow Big Down | `ArrowBigDownIcon` | Transfer Glide | The directional arrow thrusts downward +3.2px along its pointing axis and returns smoothly to rest. |
| 48 | Arrow Big Left | `ArrowBigLeftIcon` | Transfer Glide | The directional arrow glides leftward -3.2px along its pointing axis and returns cleanly to rest. |
| 49 | Arrow Big Left Dash | `ArrowBigLeftDashIcon` | Part Split · Transfer Glide | The trailing dash anchors and pulses vertically at (20, 12) while the arrow launches leftward -3.0px. |
| 50 | Arrow Big Right | `ArrowBigRightIcon` | Transfer Glide | The directional arrow glides rightward +3.2px along its pointing axis and settles back to rest. |
| 51 | Arrow Big Right Dash | `ArrowBigRightDashIcon` | Part Split · Launch & Trail | The left dash trail stretches subtly around (4, 12) while the big right arrow surges rightward along its travel vector and settles. |
| 52 | Arrow Big Up | `ArrowBigUpIcon` | Draw & Trace · Directional Surge | The single closed arrow outline traces along its perimeter while surging upward and settling back to rest. |
| 53 | Arrow Big Up Dash | `ArrowBigUpDashIcon` | Part Split · Launch & Trail | The bottom dash expands horizontally around (12, 20) as a launch anchor while the big arrow surges upward and settles. |
| 54 | Arrow Down 01 | `ArrowDown01Icon` | Part Split · Sort & Directional Glide | The left downward arrow glides down and returns while the 0 and 1 digits separate vertically to convey ascending numeric order. |
| 55 | Arrow Down AZ | `ArrowDownAZIcon` | Part Split · Sort & Directional Glide | The downward arrow glides vertically while the A and Z letters separate vertically to signal alphabetical sorting. |
| 56 | Arrow Down From Line | `ArrowDownFromLineIcon` | Transfer Glide · Anchored Boundary | The top boundary line stays anchored while the arrow glides downward away from it inside a clipped region. |
| 57 | Arrow Down Narrow Wide | `ArrowDownNarrowWideIcon` | Part Split · Staggered Bars | The downward arrow glides vertically while the three right-hand bars trace left-to-right in a staggered narrow-to-wide cascade. |
| 58 | Arrow Down To Dot | `ArrowDownToDotIcon` | Transfer Glide · Target Dot | The arrow glides downward toward the target dot while the dot at (12, 21) pulses gently to acknowledge arrival. |
| 59 | Arrow Down To Line | `ArrowDownToLineIcon` | Transfer Glide · Anchored Boundary | The bottom baseline stays anchored while the arrow glides downward toward it inside a clipped boundary and settles. |
| 60 | Arrow Down Up | `ArrowDownUpIcon` | Part Split · Opposing Travel | The downward arrow glides down as the upward arrow glides up in opposing vertical travel before returning to rest. |
| 61 | Arrow Down ZA | `ArrowDownZAIcon` | Part Split · Sort & Directional Glide | The downward arrow glides vertically while the Z and A letters separate vertically to convey reverse-alphabetical sorting. |
| 62 | Arrow Left To Line | `ArrowLeftToLineIcon` | Transfer Glide · Anchored Boundary | The left boundary line stays fixed while the arrow glides leftward toward it inside a clipped boundary and settles. |
| 63 | Arrow Right From Line | `ArrowRightFromLineIcon` | Transfer Glide · Anchored Boundary | The left boundary line stays anchored while the arrow glides rightward away from it inside a clipped boundary. |
| 64 | Arrow Right Left | `ArrowRightLeftIcon` | Part Split · Opposing Travel | The top arrow glides right as the bottom arrow glides left in opposing horizontal exchange before returning. |
| 65 | Arrow Right To Line | `ArrowRightToLineIcon` | Transfer Glide · Anchored Boundary | The right boundary line stays anchored while the arrow glides rightward toward it inside a clipped boundary and settles. |
| 66 | Arrow Up 01 | `ArrowUp01Icon` | Part Split · Sort & Directional Glide | The upward arrow glides up and settles while the 0 and 1 digits separate vertically. |
| 67 | Arrow Up 10 | `ArrowUp10Icon` | Part Split · Sort & Directional Glide | The upward arrow glides vertically while the 1 and 0 digits separate to signal descending sort order. |
| 68 | Arrow Up AZ | `ArrowUpAZIcon` | Part Split · Sort & Directional Glide | The upward arrow glides up along its stem while the A and Z letters separate vertically. |
| 69 | Arrow Up From Line | `ArrowUpFromLineIcon` | Transfer Glide · Anchored Boundary | The bottom baseline stays anchored while the arrow glides upward away from it inside a clipped boundary. |
| 70 | Arrow Up To Line | `ArrowUpToLineIcon` | Transfer Glide · Anchored Boundary | The top boundary line stays anchored while the arrow glides upward toward it inside a clipped boundary and settles. |
| 71 | Arrow Up Wide Narrow | `ArrowUpWideNarrowIcon` | Part Split · Staggered Bars | The upward arrow glides vertically while the three right-hand bars trace left-to-right from bottom narrow to top wide. |
| 72 | Arrow Up ZA | `ArrowUpZAIcon` | Part Split · Sort & Directional Glide | The upward arrow glides vertically while the Z and A letters separate vertically. |
| 73 | Arrows From Axis Dashed Horizontal | `ArrowsFromAxisDashedHorizontalIcon` | Part Split · Opposing Travel | The four horizontal dashed axis segments stay anchored while the top and bottom arrows expand outward vertically. |
| 74 | Arrows From Axis Dashed Vertical | `ArrowsFromAxisDashedVerticalIcon` | Part Split · Opposing Travel | The four vertical dashed axis segments stay anchored while the left and right arrows expand outward horizontally. |
| 75 | Arrows From Axis Vertical | `ArrowsFromAxisVerticalIcon` | Part Split · Opposing Travel | The central vertical axis stays anchored while the left and right arrows expand outward horizontally. |
| 76 | Arrows To Axis Dashed Horizontal | `ArrowsToAxisDashedHorizontalIcon` | Part Split · Converge | The four dashed center-axis segments stay anchored horizontally while the opposing top and bottom arrows converge inward toward the axis and settle back. |
| 77 | Arrows To Axis Dashed Vertical | `ArrowsToAxisDashedVerticalIcon` | Part Split · Converge | The four vertical dashed axis segments stay anchored along x=12 while the left and right arrows converge inward toward the center line and return. |
| 78 | Arrows To Axis Horizontal | `ArrowsToAxisHorizontalIcon` | Part Split · Converge | The horizontal baseline stays stationary at y=12 while the top and bottom arrows travel inward toward the axis and return. |
| 79 | Arrows To Axis Vertical | `ArrowsToAxisVerticalIcon` | Part Split · Converge | The vertical centerline stays fixed at x=12 while the left and right arrows press inward toward the axis and settle back. |
| 80 | Arrows Up From Line | `ArrowsUpFromLineIcon` | Transfer Glide | The bottom baseline stays anchored at y=21 while the left and right upward arrows rise off the line with a crisp stagger. |
| 81 | Asterisk | `AsteriskIcon` | Mechanical Axle | The three intersecting spokes turn together through a symmetric 60° mechanical detent around the center axle (12, 12). |
| 82 | Astroid | `AstroidIcon` | Draw & Trace | The four-cusp astroid star traces smoothly along its continuous perimeter back to full closure. |
| 83 | Atom | `AtomIcon` | Mechanical Axle | The central nucleus stays anchored at (12, 12) while the two diagonal orbital loops counter-rotate 90° around it. |
| 84 | Audio Lines | `AudioLinesIcon` | Meter / Equalizer | Each of the six equalizer bars scales vertically around its own midpoint with a staggered left-to-right audio wave. |
| 85 | Audio Lines Off | `AudioLinesOffIcon` | Off / Slash | The eight muted bar segments dim gently while the diagonal slash draws cleanly across the waveform. |
| 86 | Audio Lines X | `AudioLinesXIcon` | Compound Badge | The six audio bar segments remain anchored while the two corner X strokes draw sequentially at the lower right. |
| 87 | Audio Waveform | `AudioWaveformIcon` | Draw & Trace | The continuous waveform traces cleanly left-to-right along its full oscillating path without distorting its arc caps. |
| 88 | Avocado | `AvocadoIcon` | Part Split · Center Focus | The outer halved fruit silhouette stays grounded while the round pit settles with a gentle scale pulse at (10, 14). |
| 89 | Axis 3 d | `Axis3dIcon` | Part Split · Depth Trace | The L-shaped X/Y axes remain anchored while the three dashed Z-axis depth segments trace outward from the origin. |
| 90 | Azerbaijani Manat | `AzerbaijaniManatIcon` | Draw & Trace | The central vertical stem stays anchored while the currency arch traces smoothly over it. |
| 91 | Baby | `BabyIcon` | Part Split · Expression | The head contour stays grounded while both eyes blink gently around y=12 and the smile perks upward. |
| 92 | Backpack | `BackpackIcon` | Part Split · Handle & Seam | The pack body and front pocket stay grounded while the top carry handle tugs upward from its seam at y=6 and the lower pocket zip traces across. |
| 93 | Bacon | `BaconIcon` | Draw & Trace | The outer wavy bacon silhouette stays stationary while the inner wavy ribbon draws cleanly along its length. |
| 94 | Badge | `BadgeIcon` | Mechanical Axle | The 8-lobed scalloped seal turns smoothly through a symmetric 45° detent around its center (12, 12). |
| 95 | Badge Cent | `BadgeCentIcon` | Part Split · Inner Glyph | The scalloped seal remains anchored while the cent vertical bar and C arc draw sequentially inside. |
| 96 | Badge Dollar Sign | `BadgeDollarSignIcon` | Part Split · Inner Glyph | The scalloped badge frame stays still while the dollar stem and S-curve trace sequentially inside. |
| 97 | Badge Euro | `BadgeEuroIcon` | Part Split · Inner Glyph | The outer scalloped badge stays anchored while the euro C-arc and horizontal bar draw sequentially. |
| 98 | Badge Exclamation Point | `BadgeExclamationPointIcon` | Part Split · Alert Stem | The scalloped seal remains anchored while the exclamation stem draws downward and the dot pops at (12, 16). |
| 99 | Badge Indian Rupee | `BadgeIndianRupeeIcon` | Part Split · Inner Glyph | The scalloped seal stays anchored while the two top crossbars and sweeping rupee curve trace sequentially inside. |
| 100 | Badge Info | `BadgeInfoIcon` | Part Split · Info Stem | The scalloped seal remains anchored while the info stem draws upward and the top dot settles with a restrained pop at (12, 8). |

---

### Batch 3B — Upgraded Thoughtful Pass (100 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Badge Japanese Yen | `BadgeJapaneseYenIcon` | Part Split · Draw & Trace | Outer scalloped seal stays anchored while the inner yen stem, branches, and crossbars draw in top-to-bottom sequence. |
| 2 | Badge Minus | `BadgeMinusIcon` | Part Split · Draw & Trace | Outer scalloped seal stays stationary while the inner minus bar draws and expands horizontally around its center (12, 12). |
| 3 | Badge Plus | `BadgePlusIcon` | Mechanical Axle | Outer scalloped seal stays anchored while the inner plus cross rotates cleanly by a 90° mechanical detent around (12, 12). |
| 4 | Badge Pound Sterling | `BadgePoundSterlingIcon` | Part Split · Draw & Trace | Outer scalloped seal remains grounded while the pound curved stem, middle crossbar, and base bar draw in staggered order. |
| 5 | Badge Question Mark | `BadgeQuestionMarkIcon` | Part Split · Draw & Trace | Outer scalloped seal stays still while the question hook draws with an inquisitive tilt and the dot pops in sequence. |
| 6 | Badge Russian Ruble | `BadgeRussianRubleIcon` | Part Split · Draw & Trace | Outer scalloped seal stays anchored while the ruble loop-and-stem and lower crossbar trace sequentially inside. |
| 7 | Badge Swiss Franc | `BadgeSwissFrancIcon` | Part Split · Draw & Trace | Outer scalloped seal remains stationary while the franc stem, middle bar, and lower crossbar draw in staggered sequence. |
| 8 | Badge Turkish Lira | `BadgeTurkishLiraIcon` | Part Split · Draw & Trace | Outer scalloped seal stays anchored while the lira curve and diagonal crossbar draw sequentially. |
| 9 | Baggage Claim | `BaggageClaimIcon` | Part Split · Transfer Glide | The conveyor rail and rollers stay grounded while the suitcase and handle glide smoothly forward along the belt. |
| 10 | Balcony | `BalconyIcon` | Part Split · Draw & Trace | The balcony terrace, railing, and posts stay grounded while the arched window frame and side balusters draw in sequence. |
| 11 | Ball Wave | `BallWaveIcon` | Part Split · Signal Wave | The beach ball bobs upward and rolls around its center (12, 9) while the ocean wave swells smoothly beneath it. |
| 12 | Balloon | `BalloonIcon` | Mechanical Axle | The balloon and string arc softly around the bottom knot (17, 22) while the inner specular highlight traces along the dome. |
| 13 | Banana | `BananaIcon` | Hinge & Frame | The standing banana body stays anchored while the side peel flap hinges open from (4, 13) and traces outward. |
| 14 | Bandage | `BandageIcon` | Part Split · Draw & Trace | Outer bandage casing stays still while the gauze seams draw cleanly and the 4 center pores pulse in sequence. |
| 15 | Bangladeshi Taka | `BangladeshiTakaIcon` | Draw & Trace | The curved taka stem traces from top to tail, followed by the horizontal crossbar drawing left-to-right. |
| 16 | Banknote Arrow Down | `BanknoteArrowDownIcon` | Transfer Glide | The banknote silhouette, emblem circle, and dots stay anchored while the bottom-right arrow glides down along its vector. |
| 17 | Banknote Arrow Up | `BanknoteArrowUpIcon` | Transfer Glide | The banknote silhouette, emblem circle, and dots stay anchored while the bottom-right arrow glides up along its vector. |
| 18 | Banknote Check | `BanknoteCheckIcon` | Compound Badge | The banknote body stays grounded while the bottom-right checkmark draws in cleanly around its own center (19, 19). |
| 19 | Banknote X | `BanknoteXIcon` | Compound Badge | The banknote body stays anchored while the two corner X strokes draw sequentially in place. |
| 20 | Barcode | `BarcodeIcon` | Part Split · Signal Wave | All 5 vertical barcode bars pulse vertically from their centers in a staggered left-to-right scanner sweep. |
| 21 | Barrel | `BarrelIcon` | Part Split · Mechanical Axle | Outer barrel profile and horizontal hoops stay anchored while the vertical curved staves glide across to suggest rotation. |
| 22 | Baseball | `BaseballIcon` | Mechanical Axle | The outer sphere circle stays stationary while the inner curved seams and 4 stitches rotate 35° around (12, 12). |
| 23 | Basketball | `BasketballIcon` | Mechanical Axle | The outer sphere circle stays anchored while the cross and side seams rotate 45° around (12, 12). |
| 24 | Bath | `BathIcon` | Hinge & Frame | The tub body and feet stay grounded while the faucet head pivots at (9, 5) and the water rim line draws across. |
| 25 | Battery | `BatteryIcon` | Part Split · Draw & Trace | The battery casing perimeter traces while the positive terminal contact pulses inward around (22, 12). |
| 26 | Battery Charging | `BatteryChargingIcon` | Draw & Trace · Energy Surge | The battery casing and terminal stay grounded while the lightning bolt surges down and pulses subtly around its own center (10, 12). |
| 27 | Battery Exclamation Point | `BatteryExclamationPointIcon` | Part Split · Alert Pulse | The battery shell stays anchored while the exclamation stem draws downward and the dot pulses in place at (10, 16). |
| 28 | Battery Full | `BatteryFullIcon` | Meters & Signals · Staggered Fill | The outer battery rect and terminal remain stationary while the three charge bars rise sequentially left-to-right from their base. |
| 29 | Battery Low | `BatteryLowIcon` | Meters & Signals · Low Pulse | The battery casing and terminal stay grounded while the single charge bar pulses vertically and dims slightly to signal low power. |
| 30 | Battery Plus | `BatteryPlusIcon` | Compound Badge · In-Place Plus | The battery casing and terminal stay stationary while the inner plus strokes draw sequentially and pulse around their center (10, 12). |
| 31 | Beach Ball | `BeachBallIcon` | Mechanical Axle · Seam Roll | The outer sphere circle stays stationary while the diagonal beach-ball stripe rotates 45° around the ball axle (12, 12). |
| 32 | Beaker | `BeakerIcon` | Mechanical Axle · Gravity Liquid | The beaker glass tilts -8° on its base (12, 21) while the liquid line counter-rotates +8° around (12, 14) to stay level. |
| 33 | Bean | `BeanIcon` | Draw & Trace · Organic Contour | The outer bean contour traces cleanly into place followed by a staggered draw along the inner hilum crease. |
| 34 | Bean Off | `BeanOffIcon` | Off / Slash · Dim & Strike | The bean silhouette dims softly while the diagonal slash draws cleanly across the icon. |
| 35 | Bed | `BedIcon` | Mechanical Hinge · Plush Settle | The headboard post stays anchored while the mattress, pillow divider, and bed rail compress gently toward the floor (12, 20). |
| 36 | Bed Double | `BedDoubleIcon` | Part Split · Pillow Plump | The lower bed frame and rail remain grounded on the floor while the headboard and double pillows plump smoothly along the y=10 seam. |
| 37 | Beef | `BeefIcon` | Part Split · Cut & Marrow | The lower steak side stays grounded while the top cut contour traces and the marrow circle pulses around its own center (12.5, 8.5). |
| 38 | Beef Off | `BeefOffIcon` | Off / Slash · Dim & Strike | The steak silhouette dims softly while the diagonal slash draws cleanly across the cut. |
| 39 | Beer | `BeerIcon` | Part Split · Foam & Fizz | The mug and handle remain grounded while the frothy foam cap rises slightly and the two inner flute lines trace with a subtle stagger. |
| 40 | Beer Off | `BeerOffIcon` | Off / Slash · Dim & Strike | The mug and foam silhouette dims gently while the diagonal slash draws cleanly across the glass. |
| 41 | Belarusian Ruble | `BelarusianRubleIcon` | Draw & Trace · Currency Strike | The main ruble stem and loop trace cleanly into place followed by the horizontal currency crossbar striking left-to-right. |
| 42 | Bell Check | `BellCheckIcon` | Compound Badge · Check & Clapper | The bell dome stays anchored while the top-right check draws cleanly around (18, 8) and the clapper gives a restrained swing. |
| 43 | Bell Electric | `BellElectricIcon` | Mechanical Axle · Hammer Strike | The bell dome and mounting base stay anchored while the striker hammer pivots around (14, 19) to tap the rim and the sound arc pulses. |
| 44 | Bell Minus | `BellMinusIcon` | Compound Badge · Minus Latch | The bell dome stays anchored while the minus bar draws cleanly around its own center (18, 8) and the clapper settles quietly. |
| 45 | Bell Plus | `BellPlusIcon` | Compound Badge · Plus Latch | The bell dome stays anchored while the corner plus draws and pulses around (18, 8) and the clapper nudges lightly. |
| 46 | Between Horizontal End | `BetweenHorizontalEndIcon` | Part Split · Slot & Pointer | The upper and lower horizontal blocks part vertically by ±1.4px while the right chevron glides 2.4px left into the insertion gap. |
| 47 | Between Horizontal Start | `BetweenHorizontalStartIcon` | Part Split · Slot & Pointer | The upper and lower horizontal blocks part vertically by ±1.4px while the left chevron glides 2.4px right into the insertion gap. |
| 48 | Between Vertical End | `BetweenVerticalEndIcon` | Part Split · Slot & Pointer | The left and right vertical blocks part horizontally by ±1.4px while the bottom chevron glides 2.4px upward into the insertion gap. |
| 49 | Between Vertical Start | `BetweenVerticalStartIcon` | Part Split · Slot & Pointer | The left and right vertical blocks part horizontally by ±1.4px while the top chevron glides 2.4px downward into the insertion gap. |
| 50 | Big Wave | `BigWaveIcon` | Part Split · Crest Surge | The lower swell stays grounded while the curling wave crest surges forward and up (+1.8px, -1.2px) followed by a staggered ripple. |
| 51 | Binary | `BinaryIcon` | Part Split · Signal Wave | The zero capsules pulse cleanly around their individual centers while the two one-digits trace in staggered sequence. |
| 52 | Binoculars | `BinocularsIcon` | Slide & Frame | The dual barrels and cross-bridges remain grounded while both eyepieces extend upward along their optical axis to focus. |
| 53 | Biohazard | `BiohazardIcon` | Mechanical Axle | The central core ring stays anchored while the three-fold trefoil blades rotate a clean 120-degree symmetric detent around the axle. |
| 54 | Bird | `BirdIcon` | Hinge & Frame | Both legs remain planted on the perch while the wing flutters from its shoulder pivot and the beak gives a quick chirp. |
| 55 | Birdhouse | `BirdhouseIcon` | Mechanical Axle | The mounting post remains anchored at the base while the birdhouse cabin sways gently around the post joint. |
| 56 | Bitcoin | `BitcoinIcon` | Draw & Trace | The tilted spine and serifs stay anchored while the upper and lower B-loops trace cleanly in sequence. |
| 57 | Blender | `BlenderIcon` | Part Split · Signal Wave | The blender pitcher and motor base stay grounded while the liquid wave churns inside and the power dot pulses. |
| 58 | Blinds | `BlindsIcon` | Slide & Frame | The top valance remains fixed while the pull cord extends downward and the four slats lift toward the rail. |
| 59 | Blocks | `BlocksIcon` | Transfer Glide | The three-block base stays anchored while the loose upper-right block slides diagonally into the open corner slot. |
| 60 | Bluetooth | `BluetoothIcon` | Draw & Trace | The continuous Bluetooth rune traces smoothly along its diagonal and vertical stroke path. |
| 61 | Bluetooth Connected | `BluetoothConnectedIcon` | Part Split · Signal Wave | The central Bluetooth rune stays anchored while both side pairing dashes snap inward to lock the connection. |
| 62 | Bluetooth Off | `BluetoothOffIcon` | Off / Slash | The split Bluetooth rune dims quietly in place while the diagonal disable slash draws across. |
| 63 | Bluetooth Searching | `BluetoothSearchingIcon` | Part Split · Signal Wave | The Bluetooth rune stays anchored while the broadcast dot and outer radio arc pulse outward in causal stagger. |
| 64 | Bomb | `BombIcon` | Compound Badge | The bomb sphere and fuse cap remain grounded while the fuse spark crackles outward along the diagonal tip. |
| 65 | Bone | `BoneIcon` | Draw & Trace | The closed bone silhouette traces cleanly around its continuous contour and settles at rest. |
| 66 | Bone Fracture | `BoneFractureIcon` | Part Split · Fracture | Both jagged bone halves separate along the fracture line while the four stress ticks trace outward around the break. |
| 67 | Book | `BookIcon` | Draw & Trace | The closed volume silhouette draws cleanly along its spine, cover, and lower page-edge fold. |
| 68 | Book A | `BookAIcon` | Draw & Trace | The book cover remains anchored while the embossed letter A chevron and crossbar draw in calligraphic order. |
| 69 | Book Audio | `BookAudioIcon` | Part Split · Signal Wave | The book cover stays stationary while the three audio waveform bars pulse vertically in staggered equalizer cadence. |
| 70 | Book Bookmark | `BookBookmarkIcon` | Compound Badge | The book cover stays anchored while the ribbon bookmark extends downward from its top binding edge and settles. |
| 71 | Book Copy | `BookCopyIcon` | Transfer Glide | The front and back stacked volumes separate smoothly along opposite diagonals to emphasize duplication. |
| 72 | Book Dashed | `BookDashedIcon` | Draw & Trace | The corner and fold anchors stay fixed while the intermediate dashed segments ripple sequentially around the perimeter. |
| 73 | Book Down | `BookDownIcon` | Transfer Glide | The book cover remains stationary while the downward arrow glides vertically inside the cover. |
| 74 | Book Exclamation Point | `BookExclamationPointIcon` | Compound Badge | The book cover remains grounded while the exclamation stem draws and nudges along its vertical axis and the dot pops in. |
| 75 | Book Headphones | `BookHeadphonesIcon` | Part Split · Acoustic Beat | The book cover stays anchored while the headband flexes slightly and both earcup circles pulse around their own centers. |
| 76 | Book Heart | `BookHeartIcon` | Compound Emblem · Lub-Dub Pulse | Book shell stays anchored while the cover heart performs a two-beat lub-dub pulse around its own center (12, 9.75). |
| 77 | Book Key | `BookKeyIcon` | Compound Badge · Mechanical Turn | Book body remains anchored while the top-right key turns around its bow center (17, 10). |
| 78 | Book Lock | `BookLockIcon` | Compound Badge · Lock Latch | Book silhouette stays anchored while the padlock shackle lifts out of its sockets and the lock body settles at (16, 11). |
| 79 | Book Minus | `BookMinusIcon` | Part Split · Draw & Settle | Book frame stays grounded while the cover minus bar draws and settles horizontally around (12, 10). |
| 80 | Book Open Check | `BookOpenCheckIcon` | Draw & Trace · Checkmark | Open book and spine remain grounded while the right-page checkmark draws left-to-right. |
| 81 | Book Open Text | `BookOpenTextIcon` | Part Split · Staggered Reading Lines | Open book and spine remain still while the four page lines draw in left-to-right reading order. |
| 82 | Book Plus | `BookPlusIcon` | Compound Emblem · 90° Detent | Book body stays anchored while the centered cover plus rotates 90° around its own center (12, 10). |
| 83 | Book Search | `BookSearchIcon` | Compound Badge · Inspection Sweep | Book body stays anchored while the bottom-right magnifier sweeps in a brief inspection arc around (17, 18). |
| 84 | Book Type | `BookTypeIcon` | Draw & Trace · Typeset Glyph | Book frame stays anchored while the cover serif T strokes draw sequentially from crossbar to stem and foot. |
| 85 | Book Up | `BookUpIcon` | Transfer Glide · Upward Vector | Book shell stays grounded while the cover arrow glides upward along its vertical vector and settles back. |
| 86 | Book Up 2 | `BookUp2Icon` | Transfer Glide · Staggered Double Arrow | Book cover and spine stay anchored while the double-chevron arrow rises in a staggered upward cascade. |
| 87 | Book User | `BookUserIcon` | Part Split · Profile Reveal | Book silhouette stays anchored while the cover user head nods slightly and the shoulder arc traces in. |
| 88 | Book X | `BookXIcon` | Draw & Trace · Cross Sequence | Book silhouette stays grounded while the two cover X strokes draw sequentially. |
| 89 | Bookmark Check | `BookmarkCheckIcon` | Draw & Trace · Checkmark | Bookmark ribbon remains anchored while the interior checkmark draws smoothly from left to right. |
| 90 | Bookmark Minus | `BookmarkMinusIcon` | Part Split · Draw & Settle | Bookmark ribbon stays grounded while the minus bar draws and settles around its center (12, 10). |
| 91 | Bookmark Plus | `BookmarkPlusIcon` | Compound Emblem · 90° Detent | Bookmark ribbon stays anchored while the centered plus rotates 90° around (12, 10). |
| 92 | Bookmark X | `BookmarkXIcon` | Draw & Trace · Cross Sequence | Bookmark ribbon stays anchored while the two interior X strokes draw sequentially. |
| 93 | Boom Box | `BoomBoxIcon` | Mechanical / Acoustic · Bass Woofer Pulse | Boombox chassis and handle stay grounded while both speaker cones pulse around their centers and the top ticks bounce in stagger. |
| 94 | Bot | `BotIcon` | Part Split · Blink & Antenna Pivot | Bot head and ears stay anchored while both eyes blink vertically and the top antenna tilts around its base (12, 8). |
| 95 | Bot Check | `BotCheckIcon` | Compound Badge · Draw & Blink | Bot head stays anchored while the bottom-right check draws cleanly and the eyes perform an affirmative blink. |
| 96 | Bot Message Square | `BotMessageSquareIcon` | Part Split · Blink & Antenna Pivot | Speech-bubble bot head stays grounded while the eyes blink vertically and the antenna tilts at (12, 6). |
| 97 | Bot Minus | `BotMinusIcon` | Compound Badge · In-Place Settle | Bot head remains grounded while the bottom-right minus badge draws and settles around its own center (19, 19). |
| 98 | Bot Plus | `BotPlusIcon` | Compound Badge · 90° Detent | Bot head remains grounded while the bottom-right plus badge rotates 90° around its own center (19, 19). |
| 99 | Bot X | `BotXIcon` | Compound Badge · Cross Sequence | Bot head stays anchored while the bottom-right X strokes draw in sequence. |
| 100 | Bottle Wine | `BottleWineIcon` | Mechanical Axle · Base-Anchored Tilt | Wine bottle and label tilt together in a brief pour motion anchored at the bottle base (12, 22). |

---

### Batch 3C — Upgraded Thoughtful Pass (100 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Bow Arrow | `BowArrowIcon` | Part Split · Draw & Release | Bow limbs stay anchored while the arrow nocks back slightly and looses along its upper-right vector. |
| 2 | Bowl Chopsticks | `BowlChopsticksIcon` | Hinge & Frame | Bowl and food remain grounded while the two chopsticks lift slightly and pinch inward from their upper grip ends. |
| 3 | Bowling | `BowlingIcon` | Mechanical Axle | Bowling ball glides forward with its finger holes rotating around its axle (10, 14), knocking the pin backward on its base (18, 22). |
| 4 | Box | `BoxIcon` | Draw & Trace | Outer isometric box shell stays grounded while the top lid V-crease and center seam draw cleanly into place. |
| 5 | Boxes | `BoxesIcon` | Part Split · Stack Lift | Bottom two base cubes stay anchored while the top cube lifts cleanly above the stack. |
| 6 | Boxes Linked | `BoxesLinkedIcon` | Draw & Trace | Top-left cube pulses around its own center (6, 6.47), the connecting pipe traces across, and the bottom-right cube acknowledges around (18, 17.47). |
| 7 | Boxing Glove | `BoxingGloveIcon` | Mechanical Axle | Glove pivots from its wrist cuff at (13.5, 22) to deliver one crisp forward-left jab and settle back. |
| 8 | Braces Sigma | `BracesSigmaIcon` | Part Split · Frame & Trace | Left and right curly braces part gently outward while the inner sigma draws from top to bottom. |
| 9 | Brain | `BrainIcon` | Draw & Trace | Outer cerebral cortex stays anchored while the central neural stem and synapse fork fire upward with staggered pathLength. |
| 10 | Brain Circuit | `BrainCircuitIcon` | Part Split · Signal Wave | Left brain hemisphere stays anchored while the four circuit traces draw outward and each terminal node pulses around its own center. |
| 11 | Brain Off | `BrainOffIcon` | Off / Slash | Brain silhouette stays anchored and dims slightly while the diagonal slash draws cleanly across. |
| 12 | Brick Wall | `BrickWallIcon` | Draw & Trace | Outer wall frame stays grounded while the horizontal mortar courses and brick joints draw in bottom-to-top sequence. |
| 13 | Brick Wall Fire | `BrickWallFireIcon` | Compound Badge | Brick wall remains anchored while the corner flame flickers upward from its own base pivot at (17, 21). |
| 14 | Brick Wall Shield | `BrickWallShieldIcon` | Compound Badge | Brick wall stays grounded while the corner shield badge locks into place around its own center (18, 17). |
| 15 | Bridge | `BridgeIcon` | Draw & Trace | Bridge towers and deck remain grounded while the suspension catenary spans across and the two vertical cables tension into place. |
| 16 | Briefcase Business | `BriefcaseBusinessIcon` | Part Split · Grip & Settle | Top arch handle lifts cleanly (-2.2px) while the briefcase body, flap, and clasp settle downward (+1.1px) into grip. |
| 17 | Briefcase Conveyor Belt | `BriefcaseConveyorBeltIcon` | Transfer Glide | Conveyor belt and rollers stay anchored while the luggage case glides horizontally along the track. |
| 18 | Briefcase Plus | `BriefcasePlusIcon` | Compound Badge | Briefcase host stays anchored while the corner plus badge turns cleanly by 90° around its own center (19, 17). |
| 19 | Bring To Front | `BringToFrontIcon` | Part Split · Layer Depth | Back layer corners recede subtly in opacity while the foreground center square steps forward around (12, 12). |
| 20 | Broccoli | `BroccoliIcon` | Mechanical Axle | Broccoli sways gently from its stalk base at (5, 20) while its inner floret creases trace cleanly. |
| 21 | Broom | `BroomIcon` | Mechanical Axle | Broom pivots from its upper handle grip at (20, 4) to sweep back and forth across the floor. |
| 22 | Broom Sparkles | `BroomSparklesIcon` | Compound Badge | Broom sweeps from its upper grip (20, 4) while each of the three sparkles twinkles independently around its own center. |
| 23 | Brush | `BrushIcon` | Mechanical Axle | Paintbrush sweeps its bristle tip in a deliberate back-and-forth stroke pivoted at the upper handle grip (19, 5). |
| 24 | Brush Cleaning | `BrushCleaningIcon` | Mechanical Axle | Scrubbing brush translates side-to-side with a slight top-handle tilt around (12, 4) to wipe clean. |
| 25 | Bug Off | `BugOffIcon` | Off / Slash | Bug silhouette remains anchored and dims slightly while the diagonal off-slash draws from top-left to bottom-right. |
| 26 | Bug Play | `BugPlayIcon` | Compound Badge | The bug body and legs remain grounded while the antennae twitch outward from their sockets and the corner play triangle launches right on its own center. |
| 27 | Bug Stop | `BugStopIcon` | Compound Badge | The bug silhouette stays anchored while the corner stop square performs a tactile press detent around its own center (19, 18). |
| 28 | Bug X | `BugXIcon` | Compound Badge | The bug body stays stationary while the two corner cross strokes draw sequentially from 25% to full length. |
| 29 | Building | `BuildingIcon` | Part Split · Signal Wave | The building frame stays grounded while the entrance door traces in and the three window floors illuminate sequentially from bottom to top. |
| 30 | Building Complex | `BuildingComplexIcon` | Draw & Trace | The flanking side wings stay grounded while the central tower, arched entry, and upper floor bars draw in from bottom to top. |
| 31 | Building Complex Plus | `BuildingComplexPlusIcon` | Compound Badge | The building complex remains anchored while the corner plus badge scales gently around (19, 19) as its two strokes draw in sequence. |
| 32 | Bus Front | `BusFrontIcon` | Part Split · Suspension & Lights | The wheels stay planted on the road while the bus chassis lifts gently on its suspension and both headlights blink. |
| 33 | Cable | `CableIcon` | Draw & Trace | Both connector housings stay anchored as their prongs draw out and current traces continuously along the S-shaped cable. |
| 34 | Cable Car | `CableCarIcon` | Transfer Glide | The inclined overhead cable stays stationary while the suspended gondola glides uphill along the exact -0.25 cable slope with a slight pendulum sway. |
| 35 | Cake | `CakeIcon` | Part Split · Candle Flicker | The cake base and plate stay grounded while the frosting wave traces across and the three candle flames flicker upward in sequence. |
| 36 | Cake Slice | `CakeSliceIcon` | Part Split · Layer & Settle | The slice wedge stays grounded while the two cream filling lines draw across and the cherry bounces gently onto its notch. |
| 37 | Calculator | `CalculatorIcon` | Part Split · Keypad & Display | The calculator body stays anchored while keypad buttons cascade, the tall enter key presses, and the top display bar draws its result. |
| 38 | Calendar 1 | `Calendar1Icon` | Part Split · Rings & Draw | The calendar frame stays grounded while the two top binding rings lift in sequence and the numeral 1 draws into view. |
| 39 | Calendar Arrow Left | `CalendarArrowLeftIcon` | Transfer Glide | The calendar body stays anchored while the top rings lift subtly and the bottom-left arrow glides left along its vector. |
| 40 | Calendar Arrow Right | `CalendarArrowRightIcon` | Transfer Glide | The calendar body stays anchored while the top rings lift subtly and the bottom-right arrow glides right along its vector. |
| 41 | Calendar Arrow Up | `CalendarArrowUpIcon` | Transfer Glide | The calendar body stays anchored while the top rings lift subtly and the corner arrow glides upward along its axis. |
| 42 | Calendar Check | `CalendarCheckIcon` | Draw & Trace | The calendar frame stays grounded while the top rings lift subtly and the centered checkmark draws smoothly from left to right. |
| 43 | Calendar Check 2 | `CalendarCheck2Icon` | Compound Badge | The calendar frame stays anchored while the top rings lift and the bottom-right checkmark draws cleanly around (19, 19). |
| 44 | Calendar Chevrons Left | `CalendarChevronsLeftIcon` | Transfer Glide | The calendar frame stays stationary while the two bottom-left chevrons glide left in tight sequence. |
| 45 | Calendar Clock | `CalendarClockIcon` | Mechanical Axle | The calendar frame and clock dial stay anchored while the clock hands sweep forward 45° around the dial axle (17, 17). |
| 46 | Calendar Cog | `CalendarCogIcon` | Mechanical Axle | The calendar frame stays grounded while the isolated corner cog rotates 45° around its true axle at (18, 18). |
| 47 | Calendar Fold | `CalendarFoldIcon` | Part Split · Fold & Rings | The calendar frame stays grounded while the top binding rings lift in sequence and the bottom-right page fold traces and creases around (18, 18). |
| 48 | Calendar Heart | `CalendarHeartIcon` | Compound Badge | The calendar frame stays anchored while the top rings lift subtly and the corner heart gives a quiet lub-dub pulse around its own center (18, 17.75). |
| 49 | Calendar Minus | `CalendarMinusIcon` | Compound Badge | The calendar frame stays anchored while the top rings lift subtly and the corner minus stroke draws and widens briefly around (19, 18). |
| 50 | Calendar Minus 2 | `CalendarMinus2Icon` | Part Split · Rings & Stroke | The calendar frame stays grounded while the top binding rings lift in sequence and the centered minus bar expands briefly around (12, 15). |
| 51 | Calendar Off | `CalendarOffIcon` | Off / Slash | Calendar frame, header, and binding ring dim slightly while the diagonal slash draws cleanly across. |
| 52 | Calendar Plus 2 | `CalendarPlus2Icon` | Compound Badge · Staggered Rings | Calendar body and header stay grounded while the binding rings lift in sequence and the centered plus draws stroke-by-stroke. |
| 53 | Calendar Range | `CalendarRangeIcon` | Part Split · Timeline Range | Calendar frame, header, and rings stay anchored while the range dots pulse and both span bars extend across in sequence. |
| 54 | Calendar Rss | `CalendarRssIcon` | Part Split · Signal Wave | Calendar frame stays anchored while the RSS origin dot pulses and both signal arcs ripple outward sequentially. |
| 55 | Calendar Search | `CalendarSearchIcon` | Compound Badge · Inspect | Calendar body stays stationary while the magnifying glass and handle sweep smoothly around the lens center. |
| 56 | Calendar Sync | `CalendarSyncIcon` | Compound Badge · Mechanical Axle | Calendar frame stays anchored while the opposing sync arrows rotate 180° counterclockwise around their own center at (16, 16). |
| 57 | Calendar X | `CalendarXIcon` | Compound Badge · Draw & Trace | Calendar frame, header, and rings stay stationary while both cross strokes draw cleanly in sequence. |
| 58 | Calendar X 2 | `CalendarX2Icon` | Compound Badge · Draw & Trace | Calendar host stays grounded while the corner X strokes draw sequentially at the bottom-right. |
| 59 | Camcorder | `CamcorderIcon` | Part Split · Focus Aperture | Camcorder body and handle stay grounded while the outer lens ring traces around (8, 10) and the inner aperture contracts to focus. |
| 60 | Camcorder Off | `CamcorderOffIcon` | Off / Slash | Camcorder silhouette dims slightly while the diagonal slash draws cleanly across from top-left to bottom-right. |
| 61 | Camera Off | `CameraOffIcon` | Off / Slash | Camera body and broken lens dim slightly while the diagonal slash draws cleanly across the frame. |
| 62 | Can | `CanIcon` | Hinge & Frame | Tin can body, rim, and label stay anchored while the hinged lid swings open around its right contact point at (21, 10.5). |
| 63 | Can Soda | `CanSodaIcon` | Part Split · Draw & Trace | Soda can outline gives a seated press from its base while both interior label bands sweep cleanly across in sequence. |
| 64 | Candy | `CandyIcon` | Hinge & Frame · Opposing Twist | Candy body stays anchored while both wrapper ends twist outward around their pinch joints and the inner stripes trace cleanly. |
| 65 | Candy Cane | `CandyCaneIcon` | Part Split · Staggered Stripes | Candy cane tilts gently from its base while all four stripes draw sequentially up into the hook. |
| 66 | Cannabis | `CannabisIcon` | Mechanical Axle · Botanical Sway | Stem stays anchored at the base while the leaf crown sways gently around its stalk joint at (12, 18). |
| 67 | Cannabis Off | `CannabisOffIcon` | Off / Slash | Leaf segments dim slightly while the diagonal slash draws cleanly across the icon. |
| 68 | Cap | `CapIcon` | Hinge & Frame · Cap Tip | Cap tips forward from its back strap pivot at (4, 15) while the front panel seam traces along the crown. |
| 69 | Captions | `CaptionsIcon` | Part Split · Staggered Type | Caption frame stays grounded while all four subtitle bars draw in reading order from top-left to bottom-right. |
| 70 | Captions Off | `CaptionsOffIcon` | Off / Slash | Caption box and subtitle bars dim slightly while the diagonal slash draws cleanly across the frame. |
| 71 | Car | `CarIcon` | Transfer Glide · Suspension | Tires roll horizontally along the ground line while the car chassis glides forward with a light suspension lift. |
| 72 | Car Battery | `CarBatteryIcon` | Compound Badge · Polarity Charge | Battery housing and posts stay grounded while the negative and positive polarity symbols draw and pulse at their own centers. |
| 73 | Car Taxi Front | `CarTaxiFrontIcon` | Part Split · Headlight Flash | Front tires remain planted while the taxi cab settles on its suspension, flashing both headlights and pulsing the roof sign. |
| 74 | Caravan | `CaravanIcon` | Transfer Glide · Suspension | Wheel rolls along the baseline while the towed caravan body glides right with a light axle suspension lift. |
| 75 | Card Sim | `CardSimIcon` | Compound Badge · Chip Contact | Outer SIM card shell stays grounded while the chip contact pad pulses slightly and its inner circuit lines trace sequentially. |
| 76 | Carets From Axis Dashed Horizontal | `CaretsFromAxisDashedHorizontalIcon` | Part Split · Vector Separate | Dashed horizontal axis stays anchored while top and bottom carets separate vertically away from it. |
| 77 | Carets From Axis Dashed Vertical | `CaretsFromAxisDashedVerticalIcon` | Part Split · Vector Separate | Dashed vertical axis stays anchored while left and right carets separate horizontally away from it. |
| 78 | Carets From Axis Horizontal | `CaretsFromAxisHorizontalIcon` | Part Split · Vector Separate | Horizontal axis stays anchored while top and bottom carets separate vertically away from it. |
| 79 | Carets To Axis Dashed Horizontal | `CaretsToAxisDashedHorizontalIcon` | Part Split · Vector Converge | Dashed horizontal axis stays anchored while top and bottom carets converge vertically toward it. |
| 80 | Carets To Axis Dashed Vertical | `CaretsToAxisDashedVerticalIcon` | Part Split · Vector Converge | Dashed vertical axis stays anchored while left and right carets converge horizontally toward it. |
| 81 | Carets To Axis Horizontal | `CaretsToAxisHorizontalIcon` | Part Split · Vector Converge | Horizontal axis stays anchored while top and bottom carets converge vertically toward it. |
| 82 | Carets To Axis Vertical | `CaretsToAxisVerticalIcon` | Part Split · Vector Converge | Vertical axis stays anchored while left and right carets converge horizontally toward it. |
| 83 | Carrot | `CarrotIcon` | Hinge & Frame | Carrot root body stays anchored while the leafy tuft sways around its crown stem at (15, 9) and the inner crease traces. |
| 84 | Carton | `CartonIcon` | Mechanical Axle | Carton tips from its bottom-left corner at (6, 21) in a gentle pour gesture while the front fold line traces cleanly. |
| 85 | Carton Off | `CartonOffIcon` | Off / Slash | Stationary carton body dims gently while the diagonal off-slash draws across from top-left to bottom-right. |
| 86 | Case Sensitive | `CaseSensitiveIcon` | Draw & Trace | Uppercase A lifts gently on its baseline at (6.5, 16) while lowercase a bowl and stem trace sequentially. |
| 87 | Case Upper | `CaseUpperIcon` | Draw & Trace | Uppercase A stays grounded while its crossbar and uppercase B draw cleanly with staggered timing. |
| 88 | Cassette Tape | `CassetteTapeIcon` | Mechanical Axle | Cassette housing and bridge stay anchored while both tape reels wind around their axles and the tape strip feeds across. |
| 89 | Cast | `CastIcon` | Part Split · Signal Wave | Display frame stays anchored while the broadcast dot pulses and both signal arcs radiate sequentially from (2, 20). |
| 90 | Castle | `CastleIcon` | Part Split · Draw & Reveal | Fortress walls and towers remain grounded while the arched gate draws open from its base and the central crenellations lift. |
| 91 | Cat | `CatIcon` | Part Split · Blink & Tilt | Cat tilts its head slightly around its chin at (12, 21) while both eyes blink vertically and the nose twitches. |
| 92 | Cctv | `CctvIcon` | Mechanical Axle | Wall bracket stays anchored while the camera head pans smoothly around its swivel joint at (9, 15) and the indicator LED blinks. |
| 93 | Certificate | `CertificateIcon` | Compound Badge | Certificate frame stays anchored while the text lines trace, the seal pulses around (19, 13), and the ribbon tails sway from (19, 15.5). |
| 94 | Chart Area | `ChartAreaIcon` | Part Split · Chart Rise | Chart axis stays anchored while the area silhouette rises cleanly from its baseline at y=17. |
| 95 | Chart Bar | `ChartBarIcon` | Part Split · Chart Grow | Chart axis stays anchored while all three horizontal bars grow rightward from x=7 with staggered timing. |
| 96 | Chart Bar Big | `ChartBarBigIcon` | Part Split · Chart Grow | Chart axis stays anchored while both wide horizontal bars expand rightward from x=7 with staggered timing. |
| 97 | Chart Bar Decreasing | `ChartBarDecreasingIcon` | Part Split · Chart Grow | Chart axis stays anchored while the decreasing bars expand rightward from x=7 top-to-bottom. |
| 98 | Chart Bar Increasing | `ChartBarIncreasingIcon` | Part Split · Chart Grow | Chart axis stays anchored while the increasing bars expand rightward from x=7 top-to-bottom. |
| 99 | Chart Bar Stacked | `ChartBarStackedIcon` | Part Split · Chart Grow | Chart axis stays anchored while stacked bars expand rightward from x=7 and their segment dividers draw in. |
| 100 | Chart Candlestick | `ChartCandlestickIcon` | Part Split · Market Tick | Chart axis stays anchored while left and right candlesticks shift vertically in counter-phase like live price ticks. |

---

### Batch 3D — Upgraded Thoughtful Pass (100 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Chart Column Big | `ChartColumnBigIcon` | Part Split · Chart Baseline | L-frame axes remain anchored while the two column bars rise sequentially from the y=17 baseline. |
| 2 | Chart Column Decreasing | `ChartColumnDecreasingIcon` | Part Split · Chart Baseline | L-frame axes remain static while all three decreasing bars rise left-to-right from the y=17 baseline. |
| 3 | Chart Column Increasing | `ChartColumnIncreasingIcon` | Part Split · Chart Baseline | L-frame axes remain static while all three increasing bars rise left-to-right from the y=17 baseline. |
| 4 | Chart Column Stacked | `ChartColumnStackedIcon` | Part Split · Chart Baseline | L-frame axes stay anchored while each stacked column and its inner segment divider rise together from y=17. |
| 5 | Chart Gantt | `ChartGanttIcon` | Draw & Trace | L-frame axes remain anchored while the three horizontal Gantt task bars draw sequentially from top to bottom. |
| 6 | Chart Line | `ChartLineIcon` | Draw & Trace | L-frame axes remain stationary while the plotted line traces cleanly left-to-right via pathLength. |
| 7 | Chart No Axes Column | `ChartNoAxesColumnIcon` | Part Split · Chart Baseline | Each vertical column rises sequentially from the shared y=21 floor baseline with left-to-right stagger. |
| 8 | Chart No Axes Column Decreasing | `ChartNoAxesColumnDecreasingIcon` | Part Split · Chart Baseline | Three decreasing columns rise sequentially from the shared y=21 baseline left-to-right. |
| 9 | Chart No Axes Column Increasing | `ChartNoAxesColumnIncreasingIcon` | Part Split · Chart Baseline | Three increasing columns rise sequentially from the shared y=21 baseline left-to-right. |
| 10 | Chart No Axes Combined | `ChartNoAxesCombinedIcon` | Part Split · Chart Baseline | Five columns rise sequentially from the y=21 baseline while the overlaid trend path draws left-to-right. |
| 11 | Chart No Axes Gantt | `ChartNoAxesGanttIcon` | Draw & Trace | The three horizontal timeline bars draw left-to-right in a staggered top-to-bottom cascade. |
| 12 | Chart Quadrant | `ChartQuadrantIcon` | Part Split · Scatter & Grid | Outer L-axes stay anchored while the quadrant crosshairs draw across and each data dot pulses sequentially around its own center. |
| 13 | Chart Scatter | `ChartScatterIcon` | Part Split · Scatter & Grid | L-frame axes remain anchored while the five scatter dots pulse sequentially left-to-right around their individual centers. |
| 14 | Chart Spline | `ChartSplineIcon` | Draw & Trace | L-frame axes remain anchored while the smooth spline curve draws left-to-right via pathLength. |
| 15 | Check Line | `CheckLineIcon` | Draw & Trace | The underline rule stays anchored while the checkmark draws continuously left-to-right above it. |
| 16 | Cheese | `CheeseIcon` | Part Split · Base & Detail | The cheese wedge settles softly onto its y=21 base while the central melted eye pulses around its own center. |
| 17 | Chef Hat | `ChefHatIcon` | Hinge & Frame | The toque tips cleanly from its headband pivot while the two vertical crown pleats trace upward in sequence. |
| 18 | Cherry | `CherryIcon` | Mechanical Axle | The paired cherries and stems sway smoothly from the top (12, 2) stem junction while the leaf counter-tilts lightly. |
| 19 | Chess Bishop | `ChessBishopIcon` | Hinge & Frame | The pedestal base stays anchored while the bishop mitre leans diagonally from its collar and its cleft stroke traces cleanly. |
| 20 | Chess Knight | `ChessKnightIcon` | Hinge & Frame | The pedestal base stays anchored while the knight head rears from the collar pivot and both mane crests flick cleanly. |
| 21 | Chess Pawn | `ChessPawnIcon` | Hinge & Frame | The pedestal base stays anchored while the pawn column steps forward from y=18 and its crown sphere pulses gently. |
| 22 | Chess Queen | `ChessQueenIcon` | Part Split · Crown Pearls | The queen pedestal and crown walls remain anchored while the three crown pearls pulse in left-to-right sequence. |
| 23 | Chess Rook | `ChessRookIcon` | Part Split · Base & Turret | The pedestal base stays anchored while the tower fortifies downward at y=18 and both battlement merlons trace in. |
| 24 | Chevron First | `ChevronFirstIcon` | Transfer Glide | The left stop bar holds the boundary with a subtle latch response while the chevron glides left into it and resets. |
| 25 | Chevron Last | `ChevronLastIcon` | Transfer Glide | The right stop bar holds the boundary with a subtle latch response while the chevron glides right into it and resets. |
| 26 | Chevrons Down Up | `ChevronsDownUpIcon` | Part Split · Opposing Converge | Top chevron glides down +2px while bottom chevron glides up -2px symmetrically toward center. |
| 27 | Chevrons From Axis Dashed Horizontal | `ChevronsFromAxisDashedHorizontalIcon` | Part Split · Axis Expand | Dashed horizontal axis stays anchored while top and bottom chevrons expand ±2.2px away from center. |
| 28 | Chevrons From Axis Dashed Vertical | `ChevronsFromAxisDashedVerticalIcon` | Part Split · Axis Expand | Dashed vertical axis stays anchored while left and right chevrons expand ±2.2px outward. |
| 29 | Chevrons From Axis Horizontal | `ChevronsFromAxisHorizontalIcon` | Part Split · Axis Expand | Solid horizontal axis stays anchored while top and bottom chevrons push ±2.2px outward. |
| 30 | Chevrons From Axis Vertical | `ChevronsFromAxisVerticalIcon` | Part Split · Axis Expand | Solid vertical axis stays anchored while left and right chevrons push ±2.2px horizontally outward. |
| 31 | Chevrons Left Right | `ChevronsLeftRightIcon` | Part Split · Opposing Expand | Left and right chevrons glide symmetrically outward ±2.2px along the horizontal axis. |
| 32 | Chevrons Left Right Ellipsis | `ChevronsLeftRightEllipsisIcon` | Part Split · Signal Wave | Outer brackets open ±1.6px horizontally while the three ellipsis dots ripple sequentially left-to-right. |
| 33 | Chevrons Right Left | `ChevronsRightLeftIcon` | Part Split · Opposing Converge | Left and right chevrons glide inward ±2.2px toward center before settling back to rest. |
| 34 | Chevrons To Axis Dashed Horizontal | `ChevronsToAxisDashedHorizontalIcon` | Part Split · Axis Converge | Dashed horizontal axis stays anchored while top and bottom chevrons converge ±2.2px toward it. |
| 35 | Chevrons To Axis Dashed Vertical | `ChevronsToAxisDashedVerticalIcon` | Part Split · Axis Converge | Dashed vertical axis stays anchored while left and right chevrons converge ±2.2px inward. |
| 36 | Chevrons To Axis Horizontal | `ChevronsToAxisHorizontalIcon` | Part Split · Axis Converge | Solid horizontal axis stays anchored while top and bottom chevrons converge ±2.2px toward it. |
| 37 | Chevrons To Axis Vertical | `ChevronsToAxisVerticalIcon` | Part Split · Axis Converge | Solid vertical axis stays anchored while left and right chevrons converge ±2.2px inward. |
| 38 | Chevrons Up Down | `ChevronsUpDownIcon` | Part Split · Opposing Expand | Top chevron glides up -2px while bottom chevron glides down +2px symmetrically outward. |
| 39 | Chocolate Bar | `ChocolateBarIcon` | Part Split · Sleeve & Occlusion | Lower sleeve stays grounded as the chocolate bar tucks behind the clipped foil cuff while the cuff cushions slightly. |
| 40 | Church | `ChurchIcon` | Draw & Trace | Steeple and side walls remain grounded while the cross beams and arched door trace cleanly in sequence. |
| 41 | Cigarette Off | `CigaretteOffIcon` | Off / Slash | Cigarette body and smoke dim slightly to 0.78 opacity while the diagonal slash draws across. |
| 42 | Cinema | `CinemaIcon` | Part Split · Screen & Play | Cinema screen and audience seats stay anchored while the centered play triangle nudges forward and pulses. |
| 43 | Circle | `CircleIcon` | Draw & Trace | Single-stroke circle traces smoothly around its full perimeter. |
| 44 | Circle Arrow Down | `CircleArrowDownIcon` | Transfer Glide | Outer ring stays stationary while the inner arrow glides +2.2px downward along its vector. |
| 45 | Circle Arrow Down Left Exit | `CircleArrowDownLeftExitIcon` | Transfer Glide | Outer 270-degree arc stays anchored while the arrow glides outward down-left through the opening. |
| 46 | Circle Arrow Down Right Exit | `CircleArrowDownRightExitIcon` | Transfer Glide | Outer 270-degree arc stays anchored while the arrow glides outward down-right through the opening. |
| 47 | Circle Arrow Right | `CircleArrowRightIcon` | Transfer Glide | Outer ring stays stationary while the inner arrow glides +2.2px right along its vector. |
| 48 | Circle Arrow Up | `CircleArrowUpIcon` | Transfer Glide | Outer ring stays stationary while the inner arrow glides -2.2px upward along its vector. |
| 49 | Circle Arrow Up Left Exit | `CircleArrowUpLeftExitIcon` | Transfer Glide | Outer 270-degree arc stays anchored while the arrow glides outward up-left through the opening. |
| 50 | Circle Arrow Up Right Exit | `CircleArrowUpRightExitIcon` | Transfer Glide | Outer 270-degree arc stays anchored while the arrow glides outward up-right through the opening. |
| 51 | Circle Bounce | `CircleBounceIcon` | Part Split · Bounce Arc | The parabolic trajectory traces out along its arc while the ball lifts, drops with subtle squash, and settles back at rest. |
| 52 | Circle Check Big | `CircleCheckBigIcon` | Draw & Trace | The open outer ring stays anchored while the oversized checkmark draws smoothly from left to right. |
| 53 | Circle Chevron Down | `CircleChevronDownIcon` | Transfer Glide | The outer circle stays stationary while the inner chevron glides down +2.2px along its directional vector and returns. |
| 54 | Circle Chevron Right | `CircleChevronRightIcon` | Transfer Glide | The outer circle stays stationary while the inner chevron glides right +2.2px along its directional vector and returns. |
| 55 | Circle Chevron Up | `CircleChevronUpIcon` | Transfer Glide | The outer circle stays stationary while the inner chevron glides up -2.2px along its directional vector and returns. |
| 56 | Circle Chevrons Down | `CircleChevronsDownIcon` | Part Split · Transfer Glide | The outer ring remains anchored while both chevrons glide down +2.0px with a causal top-to-bottom stagger. |
| 57 | Circle Chevrons Left | `CircleChevronsLeftIcon` | Part Split · Transfer Glide | The outer ring remains anchored while both chevrons glide left -2.0px with a causal right-to-left stagger. |
| 58 | Circle Chevrons Right | `CircleChevronsRightIcon` | Part Split · Transfer Glide | The outer ring remains anchored while both chevrons glide right +2.0px with a causal left-to-right stagger. |
| 59 | Circle Chevrons Up | `CircleChevronsUpIcon` | Part Split · Transfer Glide | The outer ring remains anchored while both chevrons glide up -2.0px with a causal bottom-to-top stagger. |
| 60 | Circle Dashed | `CircleDashedIcon` | Mechanical Axle | The 8-segment dashed ring rotates one clean 45-degree detent around its center axle (12, 12). |
| 61 | Circle Divide | `CircleDivideIcon` | Part Split · Division Pulse | The outer ring stays anchored while the division bar draws across the center and the two dots separate slightly outward. |
| 62 | Circle Dollar Sign | `CircleDollarSignIcon` | Part Split · Draw & Trace | The coin ring stays anchored while the vertical stem and S-curve trace sequentially inside. |
| 63 | Circle Dollar Sign Off | `CircleDollarSignOffIcon` | Off / Slash | The broken coin and dollar fragments dim slightly as the diagonal slash draws cleanly across the icon. |
| 64 | Circle Dot | `CircleDotIcon` | Part Split · Target Pulse | The outer ring remains grounded while the center target dot pulses cleanly around (12, 12). |
| 65 | Circle Dot Dashed | `CircleDotDashedIcon` | Mechanical Axle | The outer dashed ring rotates a 45-degree detent around (12, 12) while the center dot gives a subtle lock-on pulse. |
| 66 | Circle Ellipsis | `CircleEllipsisIcon` | Part Split · Staggered Wave | The outer ring stays anchored while the three ellipsis dots ripple sequentially from left to right. |
| 67 | Circle Equal | `CircleEqualIcon` | Part Split · Draw & Trace | The outer ring stays stationary while the top and bottom equals bars draw left-to-right in sequence. |
| 68 | Circle Fading Arrow Up | `CircleFadingArrowUpIcon` | Part Split · Transfer Glide | The segmented fading ring stays anchored while the upward arrow glides -2.4px along its vertical vector and returns. |
| 69 | Circle Fading Check | `CircleFadingCheckIcon` | Draw & Trace | The segmented fading circle stays grounded while the inner checkmark draws cleanly in place. |
| 70 | Circle Fading Play | `CircleFadingPlayIcon` | Part Split · Transfer Glide | The segmented fading ring stays anchored while the play triangle nudges forward +1.8px along its playback direction. |
| 71 | Circle Fading Plus | `CircleFadingPlusIcon` | Mechanical Axle | The segmented fading outer ring stays anchored while the centered plus sign rotates one crisp 90-degree detent around (12, 12). |
| 72 | Circle Gauge | `CircleGaugeIcon` | Mechanical Axle | The outer gauge dial and center hub stay anchored while the needle sweeps counter-clockwise and settles around its axle (12, 12). |
| 73 | Circle Letter A | `CircleLetterAIcon` | Draw & Trace | The outer circle remains anchored while the letter A arch and horizontal crossbar trace sequentially inside. |
| 74 | Circle Letter B | `CircleLetterBIcon` | Draw & Trace | The outer circle remains anchored while the continuous letter B stroke traces smoothly inside. |
| 75 | Circle Letter D | `CircleLetterDIcon` | Draw & Trace | The outer circle remains anchored while the continuous letter D stroke traces smoothly inside. |
| 76 | Circle Letter E | `CircleLetterEIcon` | Part Split · Sequential Stroke | Outer circle stays anchored while the E spine and arms trace in and the middle bar draws out from x=9. |
| 77 | Circle Letter F | `CircleLetterFIcon` | Part Split · Sequential Stroke | Outer circle stays anchored as the F stem rises into the top arm and the crossbar draws out right. |
| 78 | Circle Letter G | `CircleLetterGIcon` | Draw & Trace | Outer circle stays anchored while the continuous G spur and bowl trace smoothly to completion. |
| 79 | Circle Letter H | `CircleLetterHIcon` | Part Split · Sequential Stroke | Outer circle stays anchored while the two vertical H pillars trace upward and the crossbar bridges them. |
| 80 | Circle Letter I | `CircleLetterIIcon` | Draw & Trace | Outer circle stays anchored while the vertical I stem draws cleanly upward from base to cap. |
| 81 | Circle Letter K | `CircleLetterKIcon` | Part Split · Sequential Stroke | Outer circle stays anchored as the K stem, upper diagonal, and lower leg draw in sequence. |
| 82 | Circle Letter L | `CircleLetterLIcon` | Draw & Trace | Outer circle stays anchored while the L stroke traces down the stem and across the base. |
| 83 | Circle Letter M | `CircleLetterMIcon` | Draw & Trace | Outer circle stays anchored as the M traces continuously across both peaks. |
| 84 | Circle Letter N | `CircleLetterNIcon` | Draw & Trace | Outer circle stays anchored while the N traces up, diagonally down, and up the right stem. |
| 85 | Circle Letter O | `CircleLetterOIcon` | Concentric Pulse | Outer circle stays anchored while the inner O ring pulses concentrically outward and settles. |
| 86 | Circle Letter P | `CircleLetterPIcon` | Draw & Trace | Outer circle stays anchored as the P bowl loops into the vertical stem. |
| 87 | Circle Letter P Off | `CircleLetterPOffIcon` | Off / Slash | The split circle and P glyph dim slightly as the diagonal slash draws across the icon. |
| 88 | Circle Letter R | `CircleLetterRIcon` | Part Split · Sequential Stroke | Outer circle stays anchored while the R loop and stem trace in, followed by the diagonal leg kick. |
| 89 | Circle Letter S | `CircleLetterSIcon` | Draw & Trace | Outer circle stays anchored as the serpentine S stroke flows from top to bottom. |
| 90 | Circle Letter T | `CircleLetterTIcon` | Part Split · Sequential Stroke | Outer circle stays anchored while the T stem rises to meet the staggered top crossbar. |
| 91 | Circle Letter U | `CircleLetterUIcon` | Draw & Trace | Outer circle stays anchored while the U arc sweeps cleanly around its base curve. |
| 92 | Circle Letter V | `CircleLetterVIcon` | Draw & Trace | Outer circle stays anchored as the V stroke descends to its vertex and rises right. |
| 93 | Circle Letter W | `CircleLetterWIcon` | Draw & Trace | Outer circle stays anchored while the W traces smoothly across both lower troughs. |
| 94 | Circle Letter X | `CircleLetterXIcon` | Part Split · Sequential Stroke | Outer circle stays anchored while the two diagonal X strokes cross sequentially. |
| 95 | Circle Letter Z | `CircleLetterZIcon` | Draw & Trace | Outer circle stays anchored as the Z traces top bar, diagonal sweep, and base. |
| 96 | Circle List | `CircleListIcon` | Part Split · Staggered Rows | Outer circle stays anchored as the three bullet dots pulse and list lines draw top-to-bottom. |
| 97 | Circle Minus | `CircleMinusIcon` | Mechanical Detent | Outer circle stays anchored while the minus bar compresses and snaps back across center. |
| 98 | Circle Off | `CircleOffIcon` | Off / Slash | The split circle arcs dim slightly while the diagonal slash draws cleanly across from top-left. |
| 99 | Circle Pause | `CirclePauseIcon` | Part Split · Staggered Latch | Outer circle stays anchored as the left and right pause bars lift and settle in staggered beat. |
| 100 | Circle Percent | `CirclePercentIcon` | Part Split · Draw & Pulse | Outer circle stays anchored as the percent slash draws across and the two dots pulse on opposite corners. |

---

### Batch 3E — Upgraded Thoughtful Pass (100 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Circle Person Arms Spread | `CirclePersonArmsSpreadIcon` | Part Split · Gesture | Outer circle and legs remain grounded while the spread arms draw open around the shoulder joint and the head lifts slightly. |
| 2 | Circle Play | `CirclePlayIcon` | Part Split · Vector Nudge | Outer circle stays anchored while the play triangle nudges forward right along its playback direction and settles. |
| 3 | Circle Plus | `CirclePlusIcon` | Mechanical Axle | Outer circle stays stationary while only the inner plus cross turns a crisp 90° mechanical detent around its center. |
| 4 | Circle Pound Sterling | `CirclePoundSterlingIcon` | Draw & Trace | Coin rim stays grounded while the pound sterling stem, crossbar, and base draw in staggered sequence. |
| 5 | Circle Power | `CirclePowerIcon` | Part Split · Actuation | Outer bezel stays grounded while the vertical power pin presses inward and the inner power arc pulses cleanly. |
| 6 | Circle Slash | `CircleSlashIcon` | Off / Slash | Outer circle dims softly in place while the diagonal slash draws crisply across the center. |
| 7 | Circle Slash 2 | `CircleSlash2Icon` | Off / Slash | Outer circle softens in place while the full diagonal slash draws smoothly corner-to-corner. |
| 8 | Circle Small | `CircleSmallIcon` | Draw & Trace | Single small ring traces cleanly around its center with a subtle rotational sweep. |
| 9 | Circle Speed Lines | `CircleSpeedLinesIcon` | Transfer Glide | The orb surges rightward along its travel axis while the three trailing speed lines streak backward in staggered cadence. |
| 10 | Circle Star | `CircleStarIcon` | Mechanical Axle | Outer medal circle stays stationary while the five-pointed star rotates one 72° symmetry detent around its own center. |
| 11 | Circle Stop | `CircleStopIcon` | Part Split · Actuation | Outer ring remains stationary while the inner stop square depresses inward and latches back to rest. |
| 12 | Circle User | `CircleUserIcon` | Part Split · Portrait | Outer avatar frame stays grounded while the head lifts slightly and the shoulder path traces cleanly to the rim. |
| 13 | Circle User Round | `CircleUserRoundIcon` | Part Split · Portrait | Outer frame stays anchored while the round head lifts softly and the curved shoulder arc traces rim-to-rim. |
| 14 | Circle X | `CircleXIcon` | Draw & Trace | Outer circle stays grounded while the two cross strokes draw sequentially inside. |
| 15 | Circuit Board | `CircuitBoardIcon` | Draw & Trace | Board housing stays stationary while the two copper traces route sequentially and their solder pads pulse at each node. |
| 16 | Citrus | `CitrusIcon` | Part Split · Radial Trace | Outer citrus rind stays grounded while the inner pith arc and three radial segment dividers trace outward from the slice hub. |
| 17 | Clapperboard | `ClapperboardIcon` | Hinge & Frame | Slate body stays stationary while the top clapper arm pivots on its real hinge at (3, 11), lifts slightly, claps shut, and returns. |
| 18 | Clef Alto | `ClefAltoIcon` | Draw & Trace | Both vertical stave bars remain anchored while the ornate double-loop clef curve draws smoothly from top to bottom. |
| 19 | Clef Bass | `ClefBassIcon` | Part Split · Draw & Beat | Anchor dot stays grounded as the bass clef hook traces smoothly and the two staff dots beat in staggered sequence. |
| 20 | Clef Treble | `ClefTrebleIcon` | Draw & Trace | Single calligraphic treble clef stroke draws cleanly from its bottom tail through the upper loop into the spiral. |
| 21 | Clipboard Clock | `ClipboardClockIcon` | Compound Badge · Axle | Clipboard frame and clock bezel stay anchored while the clock hands sweep smoothly 60° around their own center at (17, 17). |
| 22 | Clipboard List | `ClipboardListIcon` | Part Split · List Trace | Clipboard frame and top clip stay grounded while the two checklist bullets and lines draw in staggered top-to-bottom sequence. |
| 23 | Clipboard Minus | `ClipboardMinusIcon` | Part Split · Draw | Clipboard clip and board outline stay stationary while the inner minus bar draws crisply left-to-right. |
| 24 | Clipboard Paste | `ClipboardPasteIcon` | Transfer Glide | Clipboard clip and board frame remain grounded while the paste arrow glides rightward along its exact vector and returns. |
| 25 | Clipboard Pen | `ClipboardPenIcon` | Compound Badge · Nib Pivot | Clipboard frame stays anchored while the corner pen pivots around its nib at (12, 22) in a crisp writing stroke. |
| 26 | Clipboard Pen Line | `ClipboardPenLineIcon` | Part Split · Write & Trace | Clipboard frame and clip remain stationary while the written line draws in and the pen scribes around its nib pivot. |
| 27 | Clipboard Plus | `ClipboardPlusIcon` | Mechanical Axle · Detent | Clipboard clip and board stay anchored while the centered plus rotates 90° around its own midpoint (12, 14). |
| 28 | Clipboard Type | `ClipboardTypeIcon` | Draw & Trace | Clipboard stays grounded while the T stem, top serif bar, and base serif draw sequentially in place. |
| 29 | Clock 1 | `Clock1Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 1 o'clock hour hand ticks 15° around (12, 12). |
| 30 | Clock 10 | `Clock10Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 10 o'clock hour hand ticks 15° around (12, 12). |
| 31 | Clock 11 | `Clock11Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 11 o'clock hour hand ticks 15° around (12, 12). |
| 32 | Clock 12 | `Clock12Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the aligned 12 o'clock hands tick 30° clockwise around (12, 12). |
| 33 | Clock 2 | `Clock2Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 2 o'clock hour hand ticks 15° around (12, 12). |
| 34 | Clock 3 | `Clock3Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 3 o'clock hour hand ticks 15° around (12, 12). |
| 35 | Clock 4 | `Clock4Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 4 o'clock hour hand ticks 15° around (12, 12). |
| 36 | Clock 6 | `Clock6Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 6 o'clock hour hand ticks 15° around (12, 12). |
| 37 | Clock 7 | `Clock7Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 7 o'clock hour hand ticks 15° around (12, 12). |
| 38 | Clock 8 | `Clock8Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 8 o'clock hour hand ticks 15° around (12, 12). |
| 39 | Clock 9 | `Clock9Icon` | Mechanical Axle · Dial | Outer dial circle stays anchored while the minute hand sweeps 45° and the 9 o'clock hour hand ticks 15° around (12, 12). |
| 40 | Clock Arrow Down | `ClockArrowDownIcon` | Compound Badge · Transfer Glide | Dial arc stays anchored, hands tick gently around (12, 12), and the corner down arrow glides downward and settles. |
| 41 | Clock Arrow Left | `ClockArrowLeftIcon` | Compound Badge · Transfer Glide | Dial arc stays anchored, hands tick gently around (12, 12), and the corner left arrow glides left and settles. |
| 42 | Clock Arrow Right | `ClockArrowRightIcon` | Compound Badge · Transfer Glide | Dial arc stays anchored, hands tick gently around (12, 12), and the corner right arrow glides right and settles. |
| 43 | Clock Check | `ClockCheckIcon` | Compound Badge · Draw & Trace | Dial arc stays anchored while hands tick around (12, 12) and the corner checkmark draws cleanly around (19, 19). |
| 44 | Clock Exclamation Point | `ClockExclamationPointIcon` | Compound Badge · Alert | Dial arc stays anchored while hands tick around (12, 12), the exclamation stem draws and drops along its axis, and the dot pulses at (20, 21). |
| 45 | Clock Fading | `ClockFadingIcon` | Mechanical Axle · Staggered Fade | Main dial arc stays anchored while hands tick clockwise around (12, 12) and the four trailing arc dashes pulse sequentially. |
| 46 | Clock Plus | `ClockPlusIcon` | Compound Badge · Mechanical Axle | Dial arc stays anchored while hands tick around (12, 12) and the corner plus badge rotates 90° around its own center (19, 19). |
| 47 | Clock X | `ClockXIcon` | Compound Badge · Draw & Trace | Dial arc stays anchored while hands tick around (12, 12) and the corner X strokes draw sequentially in place. |
| 48 | Closed Caption | `ClosedCaptionIcon` | Draw & Trace | Outer screen frame stays grounded while the two C glyphs draw sequentially left-to-right like live captions. |
| 49 | Cloud Check | `CloudCheckIcon` | Compound Badge · Draw & Trace | Cloud silhouette remains stationary while the checkmark draws cleanly and latches around its own center (13, 17.75). |
| 50 | Cloud Cog | `CloudCogIcon` | Mechanical Axle · Cog | Cloud silhouette stays anchored while the embedded cog and all eight teeth rotate 45° around their true axle (12, 17). |
| 51 | Cloud Download | `CloudDownloadIcon` | Transfer Glide | The cloud outline stays anchored while the arrow shaft and chevron glide smoothly downward and reset. |
| 52 | Cloud Drizzle | `CloudDrizzleIcon` | Part Split · Precipitation | The cloud stays stationary while three staggered columns of drizzle drops fall gently below it. |
| 53 | Cloud Exclamation Point | `CloudExclamationPointIcon` | Alert Accent | The cloud remains grounded while the exclamation stem draws and lifts along its axis and the dot pulses. |
| 54 | Cloud Fog | `CloudFogIcon` | Part Split · Drift | The cloud outline stays anchored while the upper and lower fog bands drift gently in opposing horizontal directions. |
| 55 | Cloud Hail | `CloudHailIcon` | Part Split · Precipitation | The cloud stays still while three staggered columns of hail streaks and pellets drop crisply. |
| 56 | Cloud Moon | `CloudMoonIcon` | Part Split · Celestial | The foreground cloud stays anchored while the crescent moon tilts gently behind it around its own center. |
| 57 | Cloud Moon Rain | `CloudMoonRainIcon` | Part Split · Celestial & Rain | The cloud remains grounded while the crescent moon tilts behind it and the two raindrops fall in sequence. |
| 58 | Cloud Off | `CloudOffIcon` | Off / Slash | The split cloud outline dims gently in place while the diagonal slash draws cleanly across. |
| 59 | Cloud Rain Wind | `CloudRainWindIcon` | Part Split · Directional Rain | The cloud remains anchored while the three wind-slanted rain streaks travel diagonally along their down-left vector. |
| 60 | Cloud Snow | `CloudSnowIcon` | Part Split · Snow Drift | The cloud stays anchored while three staggered columns of snowflakes sway side-to-side as they drift downward. |
| 61 | Cloud Sun | `CloudSunIcon` | Part Split · Celestial | The foreground cloud stays still while the sun disc warms slightly and the four sun rays radiate outward along their vectors. |
| 62 | Cloud Sun Rain | `CloudSunRainIcon` | Part Split · Sun & Rain | The cloud stays grounded while the sun rays radiate outward above it and the two raindrops fall in sequence. |
| 63 | Cloud Upload | `CloudUploadIcon` | Transfer Glide | The cloud outline remains anchored while the arrow shaft and chevron glide upward into the cloud and settle. |
| 64 | Cloudy | `CloudyIcon` | Part Split · Parallax | The foreground cloud stays anchored while the upper background cloud drifts horizontally across the sky. |
| 65 | Clover | `CloverIcon` | Rooted Sway | The clover sways gently from its stem root at (2, 22) while the inner cross-vein draws across the leaves. |
| 66 | Club | `ClubIcon` | Mechanical Axle | The stem remains planted at the base while the trefoil crown tilts cleanly around its stem junction. |
| 67 | Coffee | `CoffeeIcon` | Part Split · Steam Rise | The mug and handle stay grounded while the three steam wisps rise in a staggered wave. |
| 68 | Cog | `CogIcon` | Mechanical Axle | The center axle hub stays stationary while the outer rim and twelve spokes turn one crisp 60° detent around (12, 12). |
| 69 | Columns 2 Plus Left | `Columns2PlusLeftIcon` | Compound Badge | The outer frame holds still while the center column divider shifts right and the isolated left plus badge draws around (5, 12). |
| 70 | Columns 3 | `Columns3Icon` | Draw & Trace | The outer rounded frame remains anchored while the two column dividers draw sequentially top to bottom. |
| 71 | Columns 3 Cog | `Columns3CogIcon` | Compound Badge | The column frame and dividers remain stationary while the isolated corner cog rotates 45° around its own center (18, 18). |
| 72 | Columns 4 | `Columns4Icon` | Draw & Trace | The outer rounded frame holds still while the three vertical column dividers draw sequentially left to right. |
| 73 | Combine | `CombineIcon` | Part Split · Merge | The corner blocks stay anchored while the stacked right sheets tuck leftward and the curved arrow nudges toward the target block. |
| 74 | Component | `ComponentIcon` | Part Split · Modular Expand | Each of the four diamond modules separates radially outward along its cardinal axis with a subtle clockwise stagger. |
| 75 | Computer | `ComputerIcon` | Part Split · Wake & Signal | The monitor and desktop chassis stay grounded while the power LED winks, the drive slot draws, and the screen cursor glides right. |
| 76 | Concierge Bell | `ConciergeBellIcon` | Mechanical Plunger | Plunger stem compresses into the dome crown as the top button presses down while the dome gives a quiet resonant pulse and the base stays anchored. |
| 77 | Construction | `ConstructionIcon` | Part Split · Hazard Sweep | Barricade frame and support posts stay grounded while the three diagonal hazard stripes sweep across sequentially. |
| 78 | Contact Round | `ContactRoundIcon` | Part Split · Card Portrait | Card frame and binder tabs remain anchored while the portrait shoulders draw on and the head settles into focus. |
| 79 | Container | `ContainerIcon` | Part Split · Structural Ribs | Outer isometric container shell and main seams stay grounded while the side-wall corrugation ribs draw upward sequentially. |
| 80 | Contrast | `ContrastIcon` | Mechanical Dial | Outer dial ring stays stationary while the inner contrast hemisphere flips 180° around center. |
| 81 | Cookie | `CookieIcon` | Part Split · Scatter Crumbs | Cookie body and interior chips recoil slightly from a bite while the three loose crumbs scatter outward. |
| 82 | Cooking Pot | `CookingPotIcon` | Hinge & Frame | Pot body and rim stay grounded while the angled lid and handle rock from the left hinge as steam lifts it. |
| 83 | Copy Minus | `CopyMinusIcon` | Part Split · Sheet & Badge | Back sheet separates up-left while the front sheet settles down-right and the inner minus stroke draws across. |
| 84 | Copy Plus | `CopyPlusIcon` | Part Split · Sheet & Badge | Back sheet separates up-left while the front sheet settles down-right and the inner plus turns 90° around its own center. |
| 85 | Copy Slash | `CopySlashIcon` | Part Split · Sheet & Badge | Back sheet separates up-left while the front sheet settles down-right and the diagonal slash draws across. |
| 86 | Copy X | `CopyXIcon` | Part Split · Sheet & Badge | Back sheet separates up-left while the front sheet settles down-right and both inner X strokes draw sequentially. |
| 87 | Copyleft | `CopyleftIcon` | Mechanical Dial | Outer ring stays stationary while the reversed C glyph rotates -24° detent around center. |
| 88 | Corner Down Left | `CornerDownLeftIcon` | Transfer Glide | Curved stem traces along the corner turn while the arrowhead glides left along the return vector. |
| 89 | Corner Left Down | `CornerLeftDownIcon` | Transfer Glide | Curved stem traces around the left turn while the arrowhead dips downward. |
| 90 | Corner Right Down | `CornerRightDownIcon` | Transfer Glide | Curved stem traces around the right turn while the arrowhead dips downward. |
| 91 | Corner Right Up | `CornerRightUpIcon` | Transfer Glide | Curved stem traces upward around the turn while the arrowhead lifts upward. |
| 92 | Corner Up Right | `CornerUpRightIcon` | Transfer Glide | Curved stem traces upward and right while the arrowhead glides right along the exit vector. |
| 93 | Cpu Ai | `CpuAiIcon` | Part Split · Circuit Trace | Chip package stays anchored while opposing pin banks pulse and the inner AI strokes draw sequentially. |
| 94 | Creative Commons | `CreativeCommonsIcon` | Draw & Trace | Outer seal stays stationary while both inner C glyphs draw and settle sequentially around their own centers. |
| 95 | Credit Card Check | `CreditCardCheckIcon` | Compound Badge | Credit card host stays anchored while the corner checkmark draws left-to-right and settles around its own center. |
| 96 | Credit Card Minus | `CreditCardMinusIcon` | Compound Badge | Credit card host stays anchored while the corner minus draws and settles around its own center. |
| 97 | Credit Card Reader | `CreditCardReaderIcon` | Part Split · Card Insertion | Reader housing stays anchored while the credit card slides smoothly upward into the reader slot and settles back. |
| 98 | Credit Card X | `CreditCardXIcon` | Compound Badge | Credit card host stays anchored while both corner X strokes draw sequentially around their own center. |
| 99 | Croissant | `CroissantIcon` | Part Split · Flaky Curl | Center pastry puff stays anchored while both flanking horn wings curl subtly outward from their fold seams. |
| 100 | Cross | `CrossIcon` | Draw & Trace | Single-stroke cross outline traces smoothly along its perimeter and settles cleanly at full stroke. |

---

### Batch 3F — Upgraded Thoughtful Pass (100 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Crosshair | `CrosshairIcon` | Part Split · Reticle Lock | Outer reticle ring stays anchored while the four cardinal crosshair ticks pinch inward toward center and settle. |
| 2 | Cuboid | `CuboidIcon` | Draw & Trace | Outer cuboid shell stays anchored while the interior Y-crease and vertical spine trace sequentially with pathLength. |
| 3 | Cup Soda | `CupSodaIcon` | Mechanical Axle | Cup body and lid stay grounded while the straw tilts from its lid entry pivot(12, 8) and the liquid wave gently bobs. |
| 4 | Currency | `CurrencyIcon` | Part Split · Radial Prongs | Center coin ring stays anchored while the four corner currency prongs flare outward along their 45° diagonals and settle. |
| 5 | Cylinder | `CylinderIcon` | Mechanical Axle | Cylinder walls remain grounded while the top elliptical cap tilts in perspective around its center axis y=5 without detaching from the side seams. |
| 6 | Dam | `DamIcon` | Part Split · Signal Wave | Dam wall and reservoir gauge lines stay anchored while the upper and lower outflow waves surge sequentially. |
| 7 | Database Arrow Down | `DatabaseArrowDownIcon` | Transfer Glide | Database cylinder stays anchored while the bottom-right arrow glides downward +2.6px along its vector and settles. |
| 8 | Database Arrow Up | `DatabaseArrowUpIcon` | Transfer Glide | Database cylinder stays anchored while the bottom-right arrow glides upward -2.6px along its vector and settles. |
| 9 | Database Backup | `DatabaseBackupIcon` | Compound Badge | Database cylinder stays anchored while the bottom-right backup arc and arrowhead trace smoothly around the badge center (17, 16.5). |
| 10 | Database Check | `DatabaseCheckIcon` | Compound Badge | Database cylinder stays anchored while the corner checkmark draws left-to-right with pathLength around its own center (19, 19). |
| 11 | Database Minus | `DatabaseMinusIcon` | Compound Badge | Database cylinder stays anchored while the corner minus stroke draws and settles around its own center (19, 19). |
| 12 | Database Plus | `DatabasePlusIcon` | Compound Badge | Database cylinder stays anchored while the corner plus strokes draw sequentially around their own center (19, 19). |
| 13 | Database Search | `DatabaseSearchIcon` | Compound Badge | Database cylinder stays anchored while the corner magnifier makes a smooth inspection sweep around its own center (19, 19). |
| 14 | Database X | `DatabaseXIcon` | Compound Badge | Database cylinder stays anchored while the two corner X strokes draw sequentially with pathLength. |
| 15 | Database Zap | `DatabaseZapIcon` | Compound Badge | Database cylinder stays anchored while the corner lightning bolt traces and pulses around its own center (20, 17). |
| 16 | Decimals Arrow Left | `DecimalsArrowLeftIcon` | Transfer Glide | Decimal dot stays anchored while the digit and bottom arrow glide left in sync to show decreasing decimal places. |
| 17 | Delete | `DeleteIcon` | Part Split · Draw & Nudge | Backspace keycap outline stays anchored while the inner X strokes draw sequentially and nudge leftward. |
| 18 | Dessert | `DessertIcon` | Part Split · Topper Drop | Bowl stays grounded while the cherry hops and settles onto the frosting dome, which cushions slightly on landing. |
| 19 | Diagram Flow Horizontal | `DiagramFlowHorizontalIcon` | Draw & Trace | Source node stays anchored while both horizontal branch connectors trace outward and the two target nodes pulse in sequence. |
| 20 | Diagram Flow Vertical | `DiagramFlowVerticalIcon` | Draw & Trace | Top source node stays anchored while both vertical branch connectors trace downward and the bottom target nodes pulse in sequence. |
| 21 | Diagram Sankey | `DiagramSankeyIcon` | Draw & Trace | Top Sankey trunk stays anchored while the middle and bottom flow ribbons trace sequentially with pathLength. |
| 22 | Diameter | `DiameterIcon` | Draw & Trace | Outer circle arcs stay anchored while the diagonal diameter chord traces between the two pulsing endpoint nodes. |
| 23 | Diamond | `DiamondIcon` | Draw & Trace | Diamond outline traces cleanly around all four beveled facets with pathLength. |
| 24 | Diamond Percent | `DiamondPercentIcon` | Part Split · Interior Glyph | Outer diamond frame stays anchored while the interior percent slash draws and both dots pop sequentially around their own centers. |
| 25 | Diamond Plus | `DiamondPlusIcon` | Mechanical Axle | Outer diamond frame stays anchored while the interior plus turns by a crisp 90° mechanical detent around (12, 12). |
| 26 | Dice 1 | `Dice1Icon` | Part Split · Pip Pulse | The outer die frame stays grounded while the center pip pulses cleanly in place around (12, 12). |
| 27 | Dice 2 | `Dice2Icon` | Part Split · Pip Sequence | The outer die frame stays static while the two diagonal pips stagger-pop around their own centers. |
| 28 | Dice 3 | `Dice3Icon` | Part Split · Pip Sequence | The outer die shell stays anchored while all three diagonal pips cascade in sequence from upper-right to lower-left. |
| 29 | Dice 4 | `Dice4Icon` | Part Split · Pip Sequence | The die body remains still while the four corner pips pop in a clockwise stagger around their centers. |
| 30 | Dice 5 | `Dice5Icon` | Part Split · Pip Sequence | The die frame stays grounded while the four corner pips cascade clockwise and the center pip lands last. |
| 31 | Dices | `DicesIcon` | Part Split · Tumble & Pips | The foreground die frame stays grounded as its two pips pop, while the back tilted die rocks outward around its own center. |
| 32 | Diff | `DiffIcon` | Draw & Trace | The lower minus baseline stays grounded while the vertical and horizontal plus strokes draw in sequentially. |
| 33 | Disc | `DiscIcon` | Draw & Trace · Hub Pulse | The outer disc rim sweeps around the hub via pathLength while the center spindle pulses cleanly. |
| 34 | Disc 2 | `Disc2Icon` | Draw & Trace · Hub Pulse | The outer disc stays anchored while the inner track ring traces around the pulsing center spindle. |
| 35 | Disc 3 | `Disc3Icon` | Mechanical Axle | The outer disc and spindle stay stationary while the two inner reflection arcs rotate one 120° detent around (12, 12). |
| 36 | Disc Album | `DiscAlbumIcon` | Draw & Trace · Hub Pulse | The album sleeve stays grounded while the recessed disc ring traces around the pulsing center spindle. |
| 37 | Display Port | `DisplayPortIcon` | Draw & Trace · Part Split | The chamfered DisplayPort housing stays anchored while the internal contact tongue traces and extends cleanly. |
| 38 | Dna | `DnaIcon` | Draw & Trace · Rung Sequence | The helical backbone curves stay stationary while the base-pair rungs sequence from bottom-left to top-right. |
| 39 | Dna Off | `DnaOffIcon` | Off / Slash | The interrupted DNA fragments dim slightly while the diagonal slash draws across cleanly. |
| 40 | Dock | `DockIcon` | Part Split · Dock Slide | The window frame and top bar stay stationary while the bottom dock pill slides up and widens slightly. |
| 41 | Dog | `DogIcon` | Part Split · Character | The lower snout stays anchored while the floppy ears tilt playfully, the eyes blink vertically, and the nose twitches. |
| 42 | Doghouse | `DoghouseIcon` | Architectural Reveal | The roof, walls, and upper crest stay grounded while the centered arched doorway draws in smoothly. |
| 43 | Dome | `DomeIcon` | Architectural Reveal | The plinth and columns stay grounded while the cupola arch and doorway trace in and the top spire settles. |
| 44 | Donut | `DonutIcon` | Mechanical Axle | The center hole stays anchored while the bitten icing ring turns gently around (12, 12) and settles. |
| 45 | Door Closed Cog | `DoorClosedCogIcon` | Compound Badge | The closed door, threshold, and knob stay stationary while the corner cog rotates 45° around its own axle (18, 18). |
| 46 | Door Closed Locked | `DoorClosedLockedIcon` | Compound Badge · Latch | The closed door stays grounded while the corner padlock shackle lifts and latches shut onto its body. |
| 47 | Door Closed Package | `DoorClosedPackageIcon` | Compound Badge | The closed door stays stationary while the doorstep parcel sets down cleanly and its top tape seam draws in. |
| 48 | Door Stairwell | `DoorStairwellIcon` | Architectural Reveal | The doorway frame and floor baseline stay anchored while the three interior stair steps draw upward in sequence. |
| 49 | Dot | `DotIcon` | Beacon Pulse | The center indicator dot performs one calm beacon pulse around (12, 12). |
| 50 | Drafting Compass | `DraftingCompassIcon` | Mechanical Axle | The top hinge ring stays pinned at (12, 5) while both legs pivot symmetrically open ±9° and the scribe arc draws across. |
| 51 | Drill | `DrillIcon` | Part Split · Mechanical Thrust | The drill housing and handle stay grounded while the chuck spins and the drill bit thrusts forward along the x-axis. |
| 52 | Drone | `DroneIcon` | Mechanical Axle · Counter-Rotating Rotors | The fuselage and diagonal arms stay anchored while each of the four rotor guards counter-rotates ±120° around its own motor hub. |
| 53 | Droplet | `DropletIcon` | Draw & Trace | The continuous droplet contour traces cleanly around its silhouette via pathLength without bouncing the icon. |
| 54 | Droplet Off | `DropletOffIcon` | Off / Slash | The broken droplet halves dim softly to 0.78 opacity while the diagonal slash draws cleanly across. |
| 55 | Droplets | `DropletsIcon` | Part Split · Staggered Drip | The large droplet swells slightly from its base anchor while the smaller left droplet drips +2.2px downward and settles. |
| 56 | Drum | `DrumIcon` | Mechanical Axle · Alternate Strike | The drum shell and tension rods remain grounded while both sticks pivot from their outer grips to strike the flexing drumhead alternately. |
| 57 | Drumstick | `DrumstickIcon` | Hinge & Frame · Knuckle Pivot | The drumstick swings decisively around its held bone-knuckle grip at (6, 18) and settles smoothly. |
| 58 | Dumbbell | `DumbbellIcon` | Part Split · Dual Weight Flex | The center bar remains anchored while both weight-plate stacks flex outward from their respective bar junctions with slight stagger. |
| 59 | Ear | `EarIcon` | Part Split · Acoustic Canal Trace | The outer ear contour stays stationary while the inner ear canal traces and pulses gently to receive sound. |
| 60 | Ear Off | `EarOffIcon` | Off / Slash | The ear contour fragments dim softly to 0.78 opacity while the diagonal slash draws cleanly across. |
| 61 | Earbuds | `EarbudsIcon` | Part Split · Stereo Stagger | The left and right earbuds lift and counter-tilt symmetrically around their own centers with a crisp stereo stagger. |
| 62 | Earbuds Off | `EarbudsOffIcon` | Off / Slash | The separated earbud fragments dim softly to 0.78 opacity while the diagonal slash draws cleanly across. |
| 63 | Earth | `EarthIcon` | Mechanical Axle · Globe Rotation | The outer globe circle stays anchored while the clipped landmass contours turn 24° around the globe center and settle. |
| 64 | Earth Lock | `EarthLockIcon` | Compound Badge · Lock Latch | The globe host stays grounded while the top-right lock shackle lifts and latches onto the pulsing padlock body around its own center. |
| 65 | Egg | `EggIcon` | Draw & Trace | The single closed egg outline traces smoothly around its shell via pathLength without bouncing the whole icon. |
| 66 | Egg Crack | `EggCrackIcon` | Part Split · Crack Draw | The outer egg shell stays grounded while the jagged fracture line draws downward from the crown. |
| 67 | Egg Fried | `EggFriedIcon` | Part Split · Yolk Pulse | The irregular egg white remains stationary while the center yolk jiggles gently around its own center. |
| 68 | Egg Off | `EggOffIcon` | Off / Slash | The egg shell fragments dim softly to 0.78 opacity while the diagonal slash draws cleanly across. |
| 69 | Eighth Note | `EighthNoteIcon` | Mechanical Axle · Notehead Pivot | The notehead circle stays grounded while the stem and flag sway around the notehead center without detaching. |
| 70 | Eject | `EjectIcon` | Transfer Glide · Upward Eject | The bottom tray bar stays grounded while the upper eject triangle lifts -2.6px upward and settles back. |
| 71 | Elevator | `ElevatorIcon` | Part Split · Up/Down Call Arrows | The elevator shaft, doors, and floor stay anchored while the up and down call chevrons travel ±2px in opposite staggered directions. |
| 72 | Emirati Dirham | `EmiratiDirhamIcon` | Part Split · Staggered Currency Bars | The D-shaped glyph stays grounded while the two horizontal currency bars draw left-to-right with causal stagger. |
| 73 | Engine | `EngineIcon` | Part Split · Dual Piston Stroke | The main engine block stays grounded while the top valve cap and left flywheel cap stroke inward in alternating piston cycles. |
| 74 | Equal | `EqualIcon` | Draw & Trace · Staggered Strokes | The upper and lower parallel strokes draw smoothly left-to-right with crisp causal stagger. |
| 75 | Equal Approximately | `EqualApproximatelyIcon` | Draw & Trace · Staggered Waves | Both tilde waves trace smoothly left-to-right via pathLength with subtle causal stagger. |
| 76 | Equal Approximately Not | `EqualApproximatelyNotIcon` | Off / Slash | Both wavy equality strokes dim softly while the diagonal slash draws cleanly across. |
| 77 | Equal Not | `EqualNotIcon` | Off / Slash | Both horizontal bars dim softly while the diagonal negation slash draws cleanly across. |
| 78 | Ethernet Port | `EthernetPortIcon` | Part Split · Pin Cascade | Port housing remains anchored while the four upper contact pins seat downward in left-to-right stagger. |
| 79 | Ev Charger | `EvChargerIcon` | Part Split · Energy & Cable | Station cabinet stays grounded while the charging cable flexes slightly and the lightning bolt charges. |
| 80 | Exclamation Mark | `ExclamationMarkIcon` | Draw & Trace · Alert Pulse | The exclamation stem draws and lifts along its vertical axis while the base dot pulses crisply. |
| 81 | Eye Closed | `EyeClosedIcon` | Part Split · Eyelid Flutter | Closed eyelid arc squeezes gently downward while the four eyelashes flutter outward in sequence. |
| 82 | Eye Dashed | `EyeDashedIcon` | Part Split · Eye Blink | Dashed eyelid contour and central iris compress vertically together for one calm blink. |
| 83 | Face Angry | `FaceAngryIcon` | Part Split · Facial Expression | Head outline stays anchored while both brows furrow inward and the frown tightens. |
| 84 | Face Expressionless | `FaceExpressionlessIcon` | Part Split · Facial Expression | Head outline stays anchored while both flat eyes glance sideways and the mouth tightens. |
| 85 | Face Neutral | `FaceNeutralIcon` | Part Split · Facial Expression | Head circle stays anchored while both eyes perform one calm blink and the neutral mouth settles. |
| 86 | Face Slightly Frowning | `FaceSlightlyFrowningIcon` | Part Split · Facial Expression | Head circle remains grounded while both eyes droop and the slight frown dips downward. |
| 87 | Face Slightly Smiling Plus | `FaceSlightlySmilingPlusIcon` | Compound Badge | Face outline stays grounded while the eyes crinkle into a smile and the corner plus turns 90° around its own center. |
| 88 | Factory | `FactoryIcon` | Part Split · Assembly Pulse | Sawtooth factory structure remains grounded while the three floor windows sequence left-to-right. |
| 89 | Fan | `FanIcon` | Mechanical Axle | Center axle point stays anchored while the four curved blades turn one crisp 90° mechanical detent. |
| 90 | Faucet | `FaucetIcon` | Mechanical Axle | Spout pipe and valve stem remain anchored while the top crossbar handle turns -14° on its hub. |
| 91 | Feather | `FeatherIcon` | Hinge & Frame · Nib Pivot | Quill pivots from its lower-left writing nib contact point with a subtle writing sweep across the baseline. |
| 92 | Ferris Wheel | `FerrisWheelIcon` | Mechanical Axle | A-frame stand, outer rim, and center hub stay grounded while the five radial spokes rotate 60° to the next spoke detent. |
| 93 | File Archive | `FileArchiveIcon` | Part Split · Zipper Track | Document sheet and folded corner stay anchored while the zipper pull slides upward and teeth pulse sequentially. |
| 94 | File Axis 3d | `FileAxis3dIcon` | Draw & Trace | Document sheet and corner fold stay stationary while the 2D axes and 3D depth diagonal draw outward in sequence. |
| 95 | File Badge | `FileBadgeIcon` | Compound Badge | Document frame stays anchored while the seal pulses at its own center and the ribbon tails sway below. |
| 96 | File Box | `FileBoxIcon` | Compound Badge | Document sheet stays stationary while the lower-left isometric box pops around its own center and its seams draw. |
| 97 | File Braces | `FileBracesIcon` | Part Split · Brace Expansion | Document sheet and folded corner stay anchored while the left and right curly braces expand symmetrically outward. |
| 98 | File Braces Corner | `FileBracesCornerIcon` | Compound Badge | Document sheet remains grounded while the corner curly braces separate symmetrically ±1.2px. |
| 99 | File Chart Column Increasing | `FileChartColumnIncreasingIcon` | Meters & Charts | Document sheet stays stationary while the three column bars rise from their y=18 baseline in left-to-right stagger. |
| 100 | File Chart Line | `FileChartLineIcon` | Draw & Trace | Document sheet and folded corner remain grounded while the trend sparkline draws across with a subtle lift. |

---

### Batch 3G — Upgraded Thoughtful Pass (100 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | File Chart Pie | `FileChartPieIcon` | Part Split · Chart Slice | Document frame and main pie ring stay anchored while the upper-right pie wedge glides outward diagonally. |
| 2 | File Check Corner | `FileCheckCornerIcon` | Compound Badge | File outline and folded corner stay anchored while the corner checkmark draws left-to-right in place. |
| 3 | File Clock | `FileClockIcon` | Mechanical Axle | Document frame and clock bezel stay anchored while the clock hands sweep forward around the dial center (7, 17). |
| 4 | File Code Corner | `FileCodeCornerIcon` | Compound Badge | File page stays anchored while the bottom-left code brackets (< and >) part outward horizontally. |
| 5 | File Cog | `FileCogIcon` | Mechanical Axle | File outline and folded corner stay anchored while the corner cog rotates one 45° detent around its axle at (7, 18). |
| 6 | File Diff | `FileDiffIcon` | Part Split · Symbol Action | File frame stays anchored while the plus symbol turns a crisp 90° detent around (12, 10) and the minus bar draws cleanly. |
| 7 | File Digit | `FileDigitIcon` | Part Split · Staggered Digits | Document frame stays anchored while the 0 and 1 digits step in a staggered vertical counter cadence. |
| 8 | File Exclamation Point | `FileExclamationPointIcon` | Part Split · Alert Accent | File frame stays anchored while the exclamation stem draws upward and the dot pulses in sequence. |
| 9 | File Headphone | `FileHeadphoneIcon` | Compound Badge | File outline and folded corner stay anchored while the headphone silhouette pulses gently around its own center (8, 16). |
| 10 | File Heart | `FileHeartIcon` | Compound Badge | File outline and folded corner stay anchored while the corner heart performs a quiet lub-dub pulse around (7, 19). |
| 11 | File Image | `FileImageIcon` | Part Split · Scene Reveal | File page stays anchored while the sun rises slightly inside the frame and the mountain ridge draws across. |
| 12 | File Input | `FileInputIcon` | Transfer Glide | File frame stays anchored while the input arrow glides rightward into the document and returns. |
| 13 | File Lock | `FileLockIcon` | Compound Badge | File frame stays anchored while the padlock shackle lifts cleanly from its sockets and the lock body settles. |
| 14 | File Minus | `FileMinusIcon` | Draw & Trace | File frame and folded corner stay anchored while the minus bar draws across and settles at (12, 15). |
| 15 | File Minus Corner | `FileMinusCornerIcon` | Compound Badge | File frame stays anchored while the corner minus bar draws and pulses around its center (17, 18). |
| 16 | File Music | `FileMusicIcon` | Compound Badge | File frame stays anchored while the musical note lifts and tilts gently around its note head at (6, 20). |
| 17 | File Output | `FileOutputIcon` | Transfer Glide | File frame stays anchored while the output arrow glides leftward out of the document and returns. |
| 18 | File Pen | `FilePenIcon` | Compound Badge | File frame stays anchored while the pen pivots at its nib (4.5, 21.5) in a smooth writing stroke. |
| 19 | File Play | `FilePlayIcon` | Part Split · Play Nudge | File frame stays anchored while the play triangle nudges forward along its playback direction around (12.5, 14). |
| 20 | File Plus Corner | `FilePlusCornerIcon` | Compound Badge | File frame stays anchored while the corner plus rotates one crisp 90° detent around its own center (17, 19). |
| 21 | File Question Mark | `FileQuestionMarkIcon` | Draw & Trace | File frame stays anchored while the question mark curve draws upward and its dot pulses in sequence. |
| 22 | File Scan | `FileScanIcon` | Compound Badge | File frame stays anchored while the four corner scan brackets pulse radially outward around the reticle center (18, 18). |
| 23 | File Search Corner | `FileSearchCornerIcon` | Compound Badge | File frame stays anchored while the corner magnifier sweeps up-left over the document and returns. |
| 24 | File Signal | `FileSignalIcon` | Part Split · Signal Wave | File frame stays anchored while the signal dot anchors the emission and the inner and outer arcs ripple outward in sequence. |
| 25 | File Sliders | `FileSlidersIcon` | Rail & Slider | File frame and slider rails stay anchored while the top and bottom thumbs glide along their tracks in opposite directions. |
| 26 | File Stack | `FileStackIcon` | Layer Cascade | Anchors the back sheet while the middle and top dog-eared sheets fan smoothly up-right in sequence. |
| 27 | File Symlink | `FileSymlinkIcon` | Transfer Glide | Keeps the document frame and fold anchored while the symlink arrowhead glides forward along the link vector. |
| 28 | File Terminal | `FileTerminalIcon` | Part Split · Prompt & Cursor | Anchors the document and dog-ear while the prompt chevron nudges right and the terminal cursor pulses. |
| 29 | File Text Sparkles | `FileTextSparklesIcon` | Compound Sparkles | Keeps the document silhouette static while text lines draw cleanly and each corner sparkle twinkles around its own center. |
| 30 | File Type | `FileTypeIcon` | Draw & Trace | Keeps the page and dog-ear anchored while the inner T glyph strokes draw sequentially from cap to serif. |
| 31 | File Type Corner | `FileTypeCornerIcon` | Compound Badge | Anchors the cutaway document frame while the bottom-left T badge draws sequentially and settles around its own center. |
| 32 | File User | `FileUserIcon` | Part Split · Portrait Reveal | Keeps the page and dog-ear stationary while the user head lifts gently and the shoulder arc traces across the bottom edge. |
| 33 | File Volume | `FileVolumeIcon` | Part Split · Signal Wave | Anchors the document and fold while the speaker cone pulses and the sound wave radiates outward. |
| 34 | File X | `FileXIcon` | Draw & Trace | Keeps the document frame and fold anchored while the two centered X strokes draw cleanly in sequence. |
| 35 | File X Corner | `FileXCornerIcon` | Compound Badge | Keeps the cutaway document anchored while the bottom-right X badge draws sequentially and pulses around its own center. |
| 36 | Fire Extinguisher | `FireExtinguisherIcon` | Mechanical Trigger & Hose | Grounds the cylinder and bracket while the trigger lever squeezes down from its valve pivot and the hose surges. |
| 37 | Fish | `FishIcon` | Mechanical Axle & Glide | Glides the fish forward along its nose axis while the tail fin swishes around its real body joint at (7, 12). |
| 38 | Fish Off | `FishOffIcon` | Off / Slash | Dims the split fish silhouette slightly while drawing the diagonal slash across the frame. |
| 39 | Fish Symbol | `FishSymbolIcon` | Draw & Trace | Traces the continuous fish ribbon stroke smoothly while nudging slightly forward along its nose direction. |
| 40 | Fishing Rod | `FishingRodIcon` | Mechanical Axle & Bob | Pivots the rod and line cleanly from the handle grip at (4, 11) while the float bobs along the vertical drop. |
| 41 | Flag Off | `FlagOffIcon` | Off / Slash | Dims the flagpole and fabric slightly while drawing the diagonal slash cleanly across. |
| 42 | Flag Triangle Left | `FlagTriangleLeftIcon` | Hoist & Flutter | Anchors the right flagpole statically while the triangular pennant ripples from its hoist line at x=18. |
| 43 | Flag Triangle Right | `FlagTriangleRightIcon` | Hoist & Flutter | Anchors the left flagpole statically while the triangular pennant ripples from its hoist line at x=6. |
| 44 | Flame Kindling | `FlameKindlingIcon` | Part Split · Base Pivot | Keeps both crossed kindling logs grounded while the flame flickers and stretches upward from its base at (12, 15). |
| 45 | Flashlight | `FlashlightIcon` | Slide & Switch | Anchors the flashlight body while the thumb switch slides upward toward the lens and the bezel ring illuminates. |
| 46 | Flashlight Off | `FlashlightOffIcon` | Off / Slash | Dims the flashlight body softly while drawing the diagonal slash cleanly across. |
| 47 | Flask Conical Off | `FlaskConicalOffIcon` | Off / Slash | Dims the conical flask and liquid level while the diagonal slash draws cleanly across. |
| 48 | Flask Round | `FlaskRoundIcon` | Mechanical Axle & Slosh | Tilts the flask neck and rim around the circular bulb center at (12, 15) while the liquid diameter counter-sloshes inside. |
| 49 | Flower | `FlowerIcon` | Mechanical Axle | Keeps the center pistil grounded at (12, 12) while the petal crown and radial creases turn cleanly by a 45° detent. |
| 50 | Flower 2 | `Flower2Icon` | Mechanical Axle & Bloom | Anchors the stem statically while the top petals turn 45° around the bloom center at (12, 8) and leaves open from the base. |
| 51 | Folder Archive | `FolderArchiveIcon` | Part Split · Zipper Track | The folder shell stays anchored while the archive zipper pull slides upward along the track and the two zipper dashes respond sequentially. |
| 52 | Folder Bookmark | `FolderBookmarkIcon` | Reveal & Clip · Ribbon Tuck | The folder shell stays grounded while the bookmark ribbon tucks up behind the top rim clip and drops smoothly back into place. |
| 53 | Folder Check | `FolderCheckIcon` | Draw & Trace · Checkmark | The folder shell remains stationary while the interior checkmark draws left-to-right with a crisp scale confirmation. |
| 54 | Folder Clock | `FolderClockIcon` | Compound Badge · Mechanical Axle | The folder shell stays anchored while the corner clock hands turn 45° around the dial axle (17, 17) as the clock face pulses lightly. |
| 55 | Folder Closed | `FolderClosedIcon` | Hinge & Frame · Flap Latch | The folder silhouette stays grounded while the horizontal closure seam lifts slightly and latches shut along the side rails. |
| 56 | Folder Code | `FolderCodeIcon` | Part Split · Tag Spread | The folder body stays anchored while the left and right angle brackets separate outward symmetrically and settle back. |
| 57 | Folder Cog | `FolderCogIcon` | Compound Badge · Mechanical Axle | The folder shell stays stationary while the isolated corner gear turns one crisp 45° detent around its real axle (18, 18). |
| 58 | Folder Dot | `FolderDotIcon` | Part Split · Beacon Pulse | The folder shell remains stationary while the interior status dot pulses cleanly in place around its own center (12, 13). |
| 59 | Folder Down | `FolderDownIcon` | Transfer Glide · Downward | The folder shell stays grounded while the download arrow glides downward into the folder and returns cleanly to rest. |
| 60 | Folder Git 2 | `FolderGit2Icon` | Draw & Trace · Branch Nodes | The folder shell stays anchored while the git branch path traces cleanly and the two commit nodes pulse in causal sequence. |
| 61 | Folder Heart | `FolderHeartIcon` | Compound Badge · Lub-Dub Pulse | The folder shell stays grounded while the isolated corner heart delivers one quiet lub-dub beat around its own center (18, 19). |
| 62 | Folder Input | `FolderInputIcon` | Transfer Glide · Inward | The folder shell remains stationary while the input arrow glides rightward into the open folder mouth and settles back. |
| 63 | Folder Kanban | `FolderKanbanIcon` | Meter & Bars · Top Rail Cascade | The folder shell stays grounded while the three kanban column bars grow downward from their y=10 rail in a left-to-right stagger. |
| 64 | Folder Key | `FolderKeyIcon` | Compound Badge · Mechanical Axle | The folder shell stays stationary while the isolated corner key turns smoothly around its bow axle (19, 20) and returns. |
| 65 | Folder Lock | `FolderLockIcon` | Compound Badge · Shackle Latch | The folder shell stays anchored while the corner padlock shackle lifts cleanly from its sockets and the lock body settles into latch. |
| 66 | Folder Minus | `FolderMinusIcon` | Part Split · Stroke Pulse | The folder shell remains stationary while the interior minus bar draws outward symmetrically from its center (12, 13). |
| 67 | Folder Open Dot | `FolderOpenDotIcon` | Part Split · Beacon Pulse | The open folder shell stays grounded while the front status dot pulses crisply around its own center (14, 15). |
| 68 | Folder Output | `FolderOutputIcon` | Transfer Glide · Outward | The folder shell stays anchored while the output arrow glides leftward out of the folder and returns smoothly to rest. |
| 69 | Folder Pen | `FolderPenIcon` | Compound Badge · Nib Pivot | The folder shell stays stationary while the isolated corner pen tilts and writes with a natural nib pivot around (2.5, 19.5). |
| 70 | Folder Plus | `FolderPlusIcon` | Mechanical Axle · 90° Detent | The folder shell stays grounded while the interior plus cross turns a crisp 90° detent around its center (12, 13). |
| 71 | Folder Plus Corner | `FolderPlusCornerIcon` | Compound Badge · 90° Detent | The folder shell stays anchored while the corner plus turns a clean 90° detent around its own geometric center (19, 17). |
| 72 | Folder Root | `FolderRootIcon` | Meter & Bars · Root Stem Growth | The folder shell stays grounded while the root stem grows upward from the baseline (12, 20) and the root node pulses into place. |
| 73 | Folder Search | `FolderSearchIcon` | Compound Badge · Inspection Sweep | The folder shell remains stationary while the isolated corner magnifier sweeps smoothly across the folder corner around (17, 17). |
| 74 | Folder Symlink | `FolderSymlinkIcon` | Transfer Glide · Link Vector | The folder shell and link stem stay anchored while the symlink arrowhead nudges rightward along its link vector. |
| 75 | Folder Sync | `FolderSyncIcon` | Compound Badge · Mechanical Axle | The folder shell stays grounded while the pair of corner sync arrows rotates 180° around its exact geometric center (17, 16). |
| 76 | Folder Tree | `FolderTreeIcon` | Part Split · Tree Stagger | Root trunk stays anchored while the upper branch draws on and both child folders indent outward in staggered sequence. |
| 77 | Folder Up | `FolderUpIcon` | Transfer Glide · Clipped Upload | The folder stays stationary while the upload arrow rises past the top rim inside a clip boundary and re-enters cleanly from below. |
| 78 | Folder User | `FolderUserIcon` | Compound Badge · Corner User | The folder remains anchored while the corner user shoulders draw on and the head pops gently at its own center. |
| 79 | Folder Users | `FolderUsersIcon` | Compound Badge · Staggered Users | The folder stays anchored while the foreground user pulses around its own center and the secondary user steps outward right. |
| 80 | Folder X | `FolderXIcon` | Draw & Trace · Sequential Cross | The folder body remains stationary while the two cross strokes draw sequentially inside it. |
| 81 | Football | `FootballIcon` | Mechanical Axle · 72° Panel Detent | The outer sphere stays anchored while the pentagon seam network rotates cleanly by one 72° facet around center. |
| 82 | Football Helmet | `FootballHelmetIcon` | Hinge & Frame · Facemask Pivot | The helmet shell and ear hole stay grounded while the facemask cage hinges upward -12° around its temple mount. |
| 83 | Footprints | `FootprintsIcon` | Part Split · Alternating Stride | The left and right footprints lift -2.4px in alternating cadence to evoke a natural walking stride. |
| 84 | Forklift | `ForkliftIcon` | Slide & Rail · Mast Fork Lift | The cab, chassis, wheels, and mast stay grounded while the lifting fork glides smoothly -5.5px up the vertical mast. |
| 85 | Form | `FormIcon` | Draw & Trace · Staggered Form Fields | Each label draws left-to-right followed by a subtle left-anchored pulse on its corresponding input field. |
| 86 | Frame | `FrameIcon` | Part Split · Framing Guides | All four intersecting crop guides cinch 1.2px inward toward the center to tighten the framing boundary. |
| 87 | Fullscreen | `FullscreenIcon` | Part Split · Radial Corner Expand | The inner viewport stays anchored while all four corner brackets push 1.6px radially outward along their diagonals. |
| 88 | Funnel Plus | `FunnelPlusIcon` | Compound Badge · Corner Plus | The funnel body stays stationary while the isolated corner plus rotates 90° around its own center (19, 6). |
| 89 | Funnel X | `FunnelXIcon` | Compound Badge · Corner Cross | The funnel silhouette remains anchored while both strokes of the corner × draw cleanly in sequence. |
| 90 | Galaxy | `GalaxyIcon` | Mechanical Axle · Galactic Spin | The galactic core stays centered while both spiral arms orbit 45° around (12, 12) and outer stars gently twinkle. |
| 91 | Gallery Horizontal | `GalleryHorizontalIcon` | Slide & Rail · Carousel Card | Both outer rail dividers stay anchored while the center gallery card glides +2.2px along the horizontal track. |
| 92 | Gallery Horizontal End | `GalleryHorizontalEndIcon` | Part Split · Staggered Deck | The rear card edge stays anchored while the middle card edge and front frame fan forward in staggered depth. |
| 93 | Gallery Thumbnails | `GalleryThumbnailsIcon` | Part Split · Staggered Thumbnails | The main preview frame stays grounded while the four thumbnail ticks lift sequentially left-to-right. |
| 94 | Gallery Vertical End | `GalleryVerticalEndIcon` | Part Split · Staggered Stack | The front frame stays grounded while the middle and rear stacked tabs fan upward -1.1px and -2.2px. |
| 95 | Gamepad | `GamepadIcon` | Part Split · Controls & Buttons | The controller body stays anchored while the D-pad rocks gently around (8, 12) and the two action buttons pulse in sequence. |
| 96 | Gamepad 2 | `Gamepad2Icon` | Part Split · Controls & Buttons | The contoured controller shell stays anchored while the D-pad rocks around (8, 11) and the face buttons pulse in stagger. |
| 97 | Gamepad Directional | `GamepadDirectionalIcon` | Part Split · Cardinal Press Wave | All four directional pads pulse radially outward by 1.4px in clockwise sequence from top to left. |
| 98 | Gap Horizontal | `GapHorizontalIcon` | Slide & Rail · Gap Expand | The central dashed divider stays anchored while the left and right layout blocks separate ±1.8px outward. |
| 99 | Gap Vertical | `GapVerticalIcon` | Slide & Rail · Gap Expand | The horizontal dashed center line stays anchored while the top and bottom layout blocks separate ±1.8px vertically. |
| 100 | Gavel | `GavelIcon` | Mechanical Axle · Handle Pivot Strike | The gavel winds back -16° and strikes +8° around its bottom-left handle grip (4.5, 19.5) before settling to rest. |

---

### Batch 3H — Upgraded Thoughtful Pass (100 Icons)

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Georgian Lari | `GeorgianLariIcon` | Draw & Trace | Anchors the horizontal base bar while the Lari arch traces smoothly and the twin top bars draw down in sequence. |
| 2 | Germ | `GermIcon` | Part Split · Organic Motility | Keeps the cell membrane and organelles stationary while the nucleus pulses at its center and the outer cilia extend in two alternating waves. |
| 3 | Germ Off | `GermOffIcon` | Off / Slash | Anchors and gently dims the germ silhouette while the diagonal off-slash draws cleanly from top-left to bottom-right. |
| 4 | Ghost | `GhostIcon` | Part Split · Float & Blink | Levitates the ghost shroud along a gentle arc while both eyes perform an independent vertical blink. |
| 5 | Git Branch Minus | `GitBranchMinusIcon` | Compound Badge | Keeps the git branch trunk and nodes stationary while the bottom-right minus badge draws and pulses around its own center. |
| 6 | Git Branch Plus | `GitBranchPlusIcon` | Compound Badge | Keeps the git branch trunk and nodes anchored while the bottom-right plus badge rotates a crisp 90-degree detent around its own center. |
| 7 | Git Commit Vertical | `GitCommitVerticalIcon` | Part Split · Commit Latch | Draws the incoming and outgoing vertical commit lines in sequence as the center commit node latches with a restrained pulse. |
| 8 | Git Compare Arrows | `GitCompareArrowsIcon` | Transfer Glide | Anchors both commit nodes while the compare routes trace and the opposing arrowheads glide along their comparison vectors. |
| 9 | Git Fork | `GitForkIcon` | Part Split · Branch Diverge | Anchors the source node while the fork bridge traces outward and both target branch nodes pulse sequentially around their own centers. |
| 10 | Git Graph | `GitGraphIcon` | Draw & Trace | Anchors the commit nodes while the left lane, center trunk, and curved branch trace sequentially and the branch head pulses. |
| 11 | Git Merge Conflict | `GitMergeConflictIcon` | Compound Badge | Keeps the branch paths and target node stationary while the top-left conflict X draws sequentially and settles around its own center. |
| 12 | Git Pull Request Arrow | `GitPullRequestArrowIcon` | Transfer Glide | Anchors the main trunk and nodes while the PR route traces and the arrowhead glides left toward the target branch. |
| 13 | Git Pull Request Closed | `GitPullRequestClosedIcon` | Compound Badge | Keeps the PR trunk, stem, and nodes stationary while the top-right closed X draws sequentially around its own center. |
| 14 | Git Pull Request Create | `GitPullRequestCreateIcon` | Compound Badge | Keeps the PR trunk, node, and branch arc anchored while the bottom-right plus badge rotates a crisp 90-degree detent around its own center. |
| 15 | Git Pull Request Draft | `GitPullRequestDraftIcon` | Part Split · Signal Wave | Anchors the main trunk and nodes while the two dashed draft segments pulse upward along the pending PR track in sequence. |
| 16 | Glass Water | `GlassWaterIcon` | Part Split · Liquid Wave | Keeps the glass tumbler grounded while the water wave tilts and settles gently inside the rim. |
| 17 | Glasses | `GlassesIcon` | Hinge & Frame | Anchors the lenses and nose bridge while both temple arms hinge inward around their real frame joints. |
| 18 | Globe Ban | `GlobeBanIcon` | Compound Badge | Keeps the globe anchored while the top-right ban circle pulses at its own center and the slash draws across. |
| 19 | Globe Check | `GlobeCheckIcon` | Compound Badge | Keeps the globe anchored while the top-right checkmark draws left-to-right and settles around its own center. |
| 20 | Globe Clock | `GlobeClockIcon` | Mechanical Axle | Keeps the globe and clock dial stationary while only the clock hands sweep smoothly around the dial center. |
| 21 | Globe Lock | `GlobeLockIcon` | Compound Badge | Anchors the globe and padlock body while the lock shackle rises cleanly from its sockets. |
| 22 | Globe Off | `GlobeOffIcon` | Off / Slash | Anchors and gently dims the globe fragments while the diagonal off-slash draws cleanly from top-left to bottom-right. |
| 23 | Globe Plus | `GlobePlusIcon` | Compound Badge | Keeps the globe anchored while the top-right plus badge rotates a crisp 90-degree detent around its own center. |
| 24 | Globe X | `GlobeXIcon` | Compound Badge | Keeps the globe anchored while the top-right X badge strokes draw sequentially and settle around their own center. |
| 25 | Goal | `GoalIcon` | Part Split · Target & Flag | Anchors the outer target ring while the inner bullseye pulses and the planted goal flag sways around its pin. |
| 26 | Golf Ball | `GolfBallIcon` | Mechanical Axle | Outer sphere remains stationary while the five surface dimples spin -28° around center (12, 12) and settle. |
| 27 | Gpu | `GpuIcon` | Mechanical Axle | GPU shroud, bracket, and PCIe connector stay anchored while both cooling fans sweep 120° around their hubs in staggered sequence. |
| 28 | Grape | `GrapeIcon` | Mechanical Axle | Vine stem stays anchored at top-right while the eight-berry cluster sways smoothly from its stem junction at (16.5, 7.5). |
| 29 | Graph Hub | `GraphHubIcon` | Part Split · Signal Wave | Top hub node pulses subtly around (12, 7) while the three distribution branches draw downward in sequence to the anchored leaf nodes. |
| 30 | Graph Path | `GraphPathIcon` | Draw & Trace | Waypoint nodes remain grounded while the three connecting edges trace sequentially along the path and the destination node pulses on arrival. |
| 31 | Graph Ring | `GraphRingIcon` | Part Split · Signal Wave | Three topology nodes stay anchored while the three connecting arcs trace sequentially around the ring. |
| 32 | Graph Star | `GraphStarIcon` | Part Split · Signal Wave | Central hub at (11, 12) pulses while the five spoke connections trace radially toward the anchored satellite nodes. |
| 33 | Grid 2x 2 | `Grid2x2Icon` | Draw & Trace | Outer square frame remains static while the vertical and horizontal interior dividers draw cleanly across. |
| 34 | Grid 2x 2 Check | `Grid2x2CheckIcon` | Compound Badge | 2x2 grid host stays anchored while the bottom-right checkmark draws left-to-right around its own center (19, 19). |
| 35 | Grid 2x 2 X | `Grid2x2XIcon` | Compound Badge | 2x2 grid host stays static while both strokes of the corner X badge draw sequentially around (19, 19). |
| 36 | Grid 3x 2 | `Grid3x2Icon` | Draw & Trace | Outer frame stays anchored while the two column dividers and horizontal row divider draw cleanly in sequence. |
| 37 | Grid 3x 3 Off | `Grid3x3OffIcon` | Off / Slash | 3x3 grid fragments stay stationary and dim to 0.72 opacity while the diagonal slash draws cleanly across the icon. |
| 38 | Grid Lines | `GridLinesIcon` | Draw & Trace | Horizontal and vertical grid guidelines draw across the canvas in staggered horizontal-then-vertical sequence. |
| 39 | Grid Lines Horizontal | `GridLinesHorizontalIcon` | Draw & Trace | Both horizontal grid lines draw left-to-right with slight causal stagger. |
| 40 | Grid Lines Vertical | `GridLinesVerticalIcon` | Draw & Trace | Both vertical grid lines draw top-to-bottom with slight causal stagger. |
| 41 | Grip | `GripIcon` | Part Split · Signal Wave | All nine grip dots pulse in place around their individual centers in a diagonal tactile wave from top-left to bottom-right. |
| 42 | Groceries | `GroceriesIcon` | Hinge & Frame | Paper grocery bag stays grounded while the baguette and produce tilt slightly outward from the bag rim and the front crease settles. |
| 43 | Group | `GroupIcon` | Hinge & Frame | Four corner selection brackets snap inward toward center while the two overlapping blocks pull slightly closer together. |
| 44 | Guitar | `GuitarIcon` | Mechanical Axle | Guitar tilts -8° from its lower bout at (7, 17) while the bridge stroke vibrates in a quick perpendicular strum. |
| 45 | Guitar Electric | `GuitarElectricIcon` | Mechanical Axle | Electric guitar tilts -10° from its lower bout at (7, 17) while the pickup bridge vibrates in a crisp strum. |
| 46 | Half Note | `HalfNoteIcon` | Part Split · Signal Wave | Notehead pulses softly on the beat around (12, 18) while the vertical stem draws upward from its tangent. |
| 47 | Ham | `HamIcon` | Hinge & Frame | Ham roast rocks gently on its base around (8, 16) while the cut-face ellipse and marrow stroke draw cleanly. |
| 48 | Hamburger | `HamburgerIcon` | Hinge & Frame | Bottom bun stays grounded while the patty and melted cheese lift 1.1px and the top bun rises 2.2px. |
| 49 | Hand | `HandIcon` | Mechanical Axle | Open hand waves smoothly from its wrist pivot at (13, 21) and settles cleanly back upright. |
| 50 | Hand Coins | `HandCoinsIcon` | Transfer Glide | Both coins drop smoothly toward the outstretched palm while the hand dips at wrist (5, 19) to catch them. |
| 51 | Hand Fist | `HandFistIcon` | Part Split · Sequential Clench | The palm and thumb stay grounded while the three curled knuckles clench downward in a tight sequence. |
| 52 | Hand Grab | `HandGrabIcon` | Part Split · Sequential Curl | The palm base stays planted while the thumb and fingers curl inward from their knuckle pivots in a staggered grab. |
| 53 | Hand Heart | `HandHeartIcon` | Part Split · Heartbeat & Cradle | The cradling hand remains anchored while the floating heart lifts slightly and gives a calm double-beat pulse around its center. |
| 54 | Hand Helping | `HandHelpingIcon` | Mechanical Axle · Wrist Tilt | The cuff stays anchored while the open helping hand tilts upward from the wrist joint in a welcoming reach. |
| 55 | Hand Platter | `HandPlatterIcon` | Hinge & Frame · Cloche Lift | The serving hand, cuff, and platter tray remain steady while the cloche dome and top knob lift and tilt open. |
| 56 | Hand Truck | `HandTruckIcon` | Mechanical Axle · Wheel Pivot | The wheel remains planted on the ground while the dolly frame and cargo box tip back -12° around the wheel axle. |
| 57 | Handbag | `HandbagIcon` | Mechanical Axle · Handle Sway | The arched handle stays anchored as the suspension point while the handbag body sways calmly beneath it. |
| 58 | Handle Bottom Right | `HandleBottomRightIcon` | Transfer Glide · Corner Resize | Both diagonal resize grip lines pull outward toward the bottom-right corner with a crisp causal stagger. |
| 59 | Hands Folded | `HandsFoldedIcon` | Part Split · Symmetrical Press | The cuffs and palm fold stay grounded while the pressed fingers lift and bow gently along the vertical centerline. |
| 60 | Hard Drive Download | `HardDriveDownloadIcon` | Transfer Glide · Clipped Entry | The download arrow descends into the clipped drive bay, re-enters from above, and returns to rest as the drive reacts and LEDs blink. |
| 61 | Hard Drive Upload | `HardDriveUploadIcon` | Transfer Glide · Clipped Exit | The upload arrow launches upward out of the clipped drive boundary and re-emerges from the bay rim while the drive LEDs blink. |
| 62 | Hat Glasses | `HatGlassesIcon` | Hinge & Frame · Hat Tip | The glasses stay grounded below while the detective hat tips downward and tilts around its brim center. |
| 63 | Haze | `HazeIcon` | Part Split · Atmospheric Drift | The half-sun dome stays anchored while the two haze bands drift in opposing directions and the rays shimmer softly. |
| 64 | Hd | `HdIcon` | Draw & Trace · Badge Focus | The outer display frame remains static while the H and D letterforms trace cleanly into crisp focus left-to-right. |
| 65 | Hdmi Port | `HdmiPortIcon` | Part Split · Contact Seat | The trapezoidal HDMI shell stays grounded while the internal contact blade draws and latches horizontally across its center. |
| 66 | Heading 1 | `Heading1Icon` | Draw & Trace · Numeral Highlight | The H stem remains anchored while the numeral 1 traces on and settles cleanly into its baseline. |
| 67 | Heading 2 | `Heading2Icon` | Draw & Trace · Numeral Highlight | The H stem remains anchored while the numeral 2 traces smoothly along its curve and settles cleanly. |
| 68 | Heading 3 | `Heading3Icon` | Draw & Trace · Numeral Highlight | The H stem stays anchored while the upper and lower loops of numeral 3 draw sequentially top-to-bottom. |
| 69 | Heading 5 | `Heading5Icon` | Draw & Trace · Numeral Highlight | The H stem stays anchored while the top bar and lower bowl of numeral 5 draw sequentially. |
| 70 | Heading 6 | `Heading6Icon` | Draw & Trace · Numeral Highlight | The H stem stays anchored while the numeral 6 stem draws downward into its lower loop, which settles around its own center. |
| 71 | Headphone Off | `HeadphoneOffIcon` | Off / Slash · Muted Host | The headphones remain anchored and dim gently to 0.78 opacity as the diagonal mute slash draws cleanly across them. |
| 72 | Headset | `HeadsetIcon` | Mechanical Axle · Boom Mic | The headband stays anchored while the boom microphone swings upward from its earcup pivot and the earcups pulse softly. |
| 73 | Heart Crack | `HeartCrackIcon` | Draw & Trace · Fracture Line | The heart body gives a tight tension shudder around its lower center while the jagged crack traces downward from the cleft. |
| 74 | Heart Handshake | `HeartHandshakeIcon` | Draw & Trace · Continuous Clasp | The continuous single-stroke heart and clasped hands trace smoothly along the contour into the handshake center. |
| 75 | Heart Minus | `HeartMinusIcon` | Compound Badge · Corner Minus | The heart silhouette stays anchored while the isolated corner minus badge draws and pulses around its own center (18, 15). |
| 76 | Heart Plus | `HeartPlusIcon` | Compound Badge | Heart silhouette stays anchored while the bottom-right plus badge draws sequentially and pulses around its own center (18, 15). |
| 77 | Heart Pulse | `HeartPulseIcon` | Part Split · Signal Wave | Heart outline delivers a quiet lub-dub beat around (12, 14) while the ECG waveform traces left-to-right across the chamber. |
| 78 | Heart X | `HeartXIcon` | Compound Badge | Heart silhouette stays stationary while both diagonal cross strokes draw sequentially around badge center (18, 15). |
| 79 | Heater | `HeaterIcon` | Part Split · Signal Wave | Radiator cabinet, feet, dials, and grille fins stay grounded while the two rising heat waves trace and shimmer upward in sequence. |
| 80 | Helicopter | `HelicopterIcon` | Mechanical Axle | Main rotor spins around mast (14, 3) and tail rotor whirs around (2, 12.5) as the fuselage pitches and hovers up. |
| 81 | Hexagon | `HexagonIcon` | Mechanical Axle | Regular hexagon rotates through one clean 60-degree symmetry detent around its geometric center (12, 12). |
| 82 | Highlighter | `HighlighterIcon` | Transfer Glide | Chisel tip and marker barrel glide across the baseline together with a slight forward tilt around contact point (5, 19). |
| 83 | Hockey Stick | `HockeyStickIcon` | Mechanical Axle | Stick winds back and swings from top grip (19, 5) while the puck reacts with a crisp vertical hop. |
| 84 | Hole | `HoleIcon` | Part Split · Depth Reveal | Outer rim ellipse remains anchored while the inner depth arc traces and recesses inward around (12, 12). |
| 85 | Hop | `HopIcon` | Mechanical Axle | Top stem stays anchored while the layered hop cone sways gently from its stem joint at (4.93, 4.93). |
| 86 | Hop Off | `HopOffIcon` | Off / Slash | Hop silhouette dims softly to 0.72 opacity while the diagonal slash draws across from (2, 2) to (22, 22). |
| 87 | Hospital | `HospitalIcon` | Part Split · Draw & Trace | Hospital tower and side wings stay grounded while the medical cross pulses around (12, 9) and the entrance arch reveals. |
| 88 | Hot Air Balloon | `HotAirBalloonIcon` | Part Split · Buoyant Ascent | Envelope inflates from collar (12, 18) and lifts upward as the suspended basket sways gently beneath it. |
| 89 | Hourglass Cog | `HourglassCogIcon` | Compound Badge | Hourglass frame stays grounded while the corner cog rotates through one 45-degree tooth detent around its own axle (18, 18). |
| 90 | House Arrow Left | `HouseArrowLeftIcon` | Transfer Glide | House frame and doorway stay anchored while the corner left arrow glides inward toward the home. |
| 91 | House Arrow Right | `HouseArrowRightIcon` | Transfer Glide | House frame and doorway stay anchored while the corner right arrow glides outward away from the home. |
| 92 | House Cog | `HouseCogIcon` | Compound Badge | House silhouette and door stay grounded while the corner cog rotates 45 degrees around its exact axle (18, 18). |
| 93 | House Crack Ground | `HouseCrackGroundIcon` | Mechanical Tilt & Crack | Ground contour stays anchored while the fault crack traces downward and the tilted house settles slightly on its foundation. |
| 94 | House Heart | `HouseHeartIcon` | Part Split · Heartbeat | House frame stays grounded while the interior heart performs a quiet lub-dub beat around its visual center (12, 13.5). |
| 95 | House Plug | `HousePlugIcon` | Part Split · Draw & Trace | House and cord stay anchored while both plug prongs extend cleanly via pathLength and the plug housing pulses in place. |
| 96 | House Plus Center | `HousePlusCenterIcon` | Mechanical Axle | House silhouette stays grounded while the centered plus rotates through a 90-degree detent around (12, 13). |
| 97 | House Wifi | `HouseWifiIcon` | Part Split · Signal Wave | House stays anchored while the wifi emitter dot pulses and both signal arcs radiate upward in causal sequence. |
| 98 | Houses | `HousesIcon` | Part Split · Draw & Trace | Foreground house stays anchored while the background house roof traces in and the front doorway reveals sequentially. |
| 99 | Ice Cream Bowl | `IceCreamBowlIcon` | Part Split · Staggered Scoops | Bowl, stem, and foot stay anchored while the three ice cream scoops hop and settle back into the rim in staggered sequence. |
| 100 | Ice Cream Cone | `IceCreamConeIcon` | Part Split · Scoop & Cone | Scoop dome lifts slightly and settles back onto the waffle rim as the cone gives a subtle grounded catch. |


---

### Baseline 499 Icons (Core, Category Modules & Batch 2A–2E)

<details>
<summary><strong>Core (AnimatedIcons + AnimatedIconsMore)</strong> (49 icons — `app/animated/page.tsx`)</summary>

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Folder | `FolderIcon` | Part Split | Opens cleanly to FolderOpen |
| 2 | Trash | `TrashIcon` | Mechanical Axle | Lid pivots on left pin |
| 3 | Copy | `CopyIcon` | Part Split | Sheets separate on diagonal |
| 4 | Lock | `LockIcon` | Part Split | Shackle lifts, keyhole latches |
| 5 | Download | `DownloadIcon` | Transfer / Mask | Arrow enters tray, resets from top |
| 6 | Upload | `UploadIcon` | Transfer / Mask | Arrow launches, tray stays still |
| 7 | Send | `SendIcon` | Transfer / Mask | Plane glides out, re-enters |
| 8 | Search | `SearchIcon` | Mechanical Axle | Lens makes inspection sweep |
| 9 | Eye | `EyeIcon` | Part Split | Lid and iris blink together |
| 10 | Refresh | `RefreshIcon` | Mechanical Axle | Partial mechanical detent turn |
| 11 | Bell | `BellIcon` | Compound Badge | Crown sway, lagging clapper |
| 12 | Check | `CheckIcon` | Draw & Trace | Stroke draws left-to-right |
| 13 | Settings | `SettingsIcon` | Mechanical Axle | Gear rotates one 45° detent |
| 14 | Home | `HomeIcon` | Draw & Trace | Door reveals cleanly along path |
| 15 | Mail | `MailIcon` | Part Split | Opens cleanly to MailOpenLu |
| 16 | Heart | `HeartIcon` | Directional Gesture | Quiet lub-dub pulse |
| 17 | Bookmark | `BookmarkIcon` | Directional Gesture | Ribbon drops and settles |
| 18 | Calendar | `CalendarIcon` | Part Split | Rings lift, 3 date dots settle |
| 19 | Sliders | `SlidersIcon` | Compound Badge | Knobs slide on split rails |
| 20 | Plus | `PlusIcon` | Mechanical Axle | Crisp 90° turn |
| 21 | Close | `XIcon` | Mechanical Axle | Calm 90° detent turn |
| 22 | Menu | `MenuIcon` | Part Split | Bars slide and compact |
| 23 | Arrow Right | `ArrowRightIcon` | Directional Gesture | Glides right and settles |
| 24 | Arrow Left | `ArrowLeftIcon` | Directional Gesture | Glides left and settles |
| 25 | Arrow Up | `ArrowUpIcon` | Directional Gesture | Glides up and settles |
| 26 | Arrow Down | `ArrowDownIcon` | Directional Gesture | Glides down and settles |
| 27 | Chevron Down | `ChevronDownIcon` | Directional Gesture | Smooth downward press |
| 28 | External Link | `ExternalLinkIcon` | Directional Gesture | Arrow launches upper-right |
| 29 | Link | `LinkIcon` | Compound Badge | Halves latch toward center |
| 30 | Pencil | `PencilIcon` | Mechanical Axle | Writes a gentle stroke |
| 31 | Share | `ShareIcon` | Transfer / Mask | Arrow departs upward |
| 32 | Paperclip | `PaperclipIcon` | Mechanical Axle | Sways from top bend |
| 33 | Scissors | `ScissorsIcon` | Part Split · Hinge / Axle | Blades snip around screw |
| 34 | Star | `StarIcon` | Mechanical Axle | Radiant pulse and turn |
| 35 | Shield | `ShieldIcon` | Directional Gesture | Grounded protective pulse |
| 36 | Zap | `ZapIcon` | Directional Gesture | Energetic strike settle |
| 37 | Flame | `FlameIcon` | Directional Gesture | Living flicker from base |
| 38 | Sparkles | `SparklesIcon` | Part Split · Hinge / Axle | Staggered gentle glimmer |
| 39 | Clock | `ClockIcon` | Mechanical Axle | Hands sweep 60° |
| 40 | Globe | `GlobeIcon` | Directional Gesture | Meridian rotates smoothly |
| 41 | Compass | `CompassIcon` | Mechanical Axle | Needle seeks north |
| 42 | Map Pin | `MapPinIcon` | Directional Gesture | Lifts and settles on tip |
| 43 | Play | `PlayIcon` | Directional Gesture | Forward nudge along axis |
| 44 | Volume | `Volume2Icon` | Part Split | Waves ripple outward |
| 45 | Mic | `MicIcon` | Directional Gesture | Capsule lifts in cradle |
| 46 | Camera | `CameraIcon` | Directional Gesture | Lens shutter click |
| 47 | Shopping Bag | `ShoppingBagIcon` | Directional Gesture | Handle lifts cleanly |
| 48 | Terminal | `TerminalIcon` | Part Split · Draw | Cursor draws left-to-right |
| 49 | Wi-Fi | `WifiIcon` | Part Split | Waves radiate sequentially |

</details>

<details>
<summary><strong>Navigation & Actions</strong> (50 icons — `app/components/animated/AnimatedNavigation.tsx`)</summary>

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Chevron Up | `ChevronUpIcon` | Directional Gesture | Nudges upward smoothly on the vertical axis |
| 2 | Chevron Left | `ChevronLeftIcon` | Directional Gesture | Nudges left smoothly on the horizontal axis |
| 3 | Chevron Right | `ChevronRightIcon` | Directional Gesture | Nudges right smoothly on the horizontal axis |
| 4 | Chevrons Up | `ChevronsUpIcon` | Part Split | Stacked chevrons cascade upward with short stagger |
| 5 | Chevrons Down | `ChevronsDownIcon` | Part Split | Stacked chevrons cascade downward with short stagger |
| 6 | Chevrons Left | `ChevronsLeftIcon` | Part Split | Stacked chevrons cascade left with short stagger |
| 7 | Chevrons Right | `ChevronsRightIcon` | Part Split | Stacked chevrons cascade right with short stagger |
| 8 | Arrow Up Right | `ArrowUpRightIcon` | Directional Gesture | Advances diagonally toward the upper-right corner |
| 9 | Arrow Up Left | `ArrowUpLeftIcon` | Directional Gesture | Advances diagonally toward the upper-left corner |
| 10 | Arrow Down Right | `ArrowDownRightIcon` | Directional Gesture | Advances diagonally toward the lower-right corner |
| 11 | Arrow Down Left | `ArrowDownLeftIcon` | Directional Gesture | Advances diagonally toward the lower-left corner |
| 12 | Arrow Left Right | `ArrowLeftRightIcon` | Part Split | Opposing horizontal arrows glide in opposite directions |
| 13 | Arrow Up Down | `ArrowUpDownIcon` | Part Split | Opposing vertical arrows glide in opposite directions |
| 14 | Move Right | `MoveRightIcon` | Part Split | Arrowhead leads ahead of the shaft to the right |
| 15 | Move Left | `MoveLeftIcon` | Part Split | Arrowhead leads ahead of the shaft to the left |
| 16 | Move Up | `MoveUpIcon` | Part Split | Arrowhead leads ahead of the shaft upward |
| 17 | Move Down | `MoveDownIcon` | Part Split | Arrowhead leads ahead of the shaft downward |
| 18 | Corner Down Right | `CornerDownRightIcon` | Directional Gesture | Stem holds while the arrowhead extends right |
| 19 | Corner Up Left | `CornerUpLeftIcon` | Directional Gesture | Stem holds while the arrowhead extends left |
| 20 | Undo | `Undo2Icon` | Mechanical Axle | Rewinds counter-clockwise around the arc center |
| 21 | Redo | `Redo2Icon` | Mechanical Axle | Advances clockwise around the arc center |
| 22 | Rotate CCW | `RotateCcwIcon` | Mechanical Axle | Partial counter-clockwise detent around center axle |
| 23 | Rotate CW | `RotateCwIcon` | Mechanical Axle | Partial clockwise detent around center axle |
| 24 | Maximize | `Maximize2Icon` | Part Split | Opposing corner arrows expand outward diagonally |
| 25 | Minimize | `Minimize2Icon` | Part Split | Opposing corner arrows draw inward diagonally |
| 26 | Expand | `ExpandIcon` | Part Split | All four corner handles expand outward from center |
| 27 | Shrink | `ShrinkIcon` | Part Split | All four corner arrows pinch inward toward center |
| 28 | Log In | `LogInIcon` | Directional Gesture | Arrow advances inside the stationary doorframe |
| 29 | Log Out | `LogOutIcon` | Directional Gesture | Arrow exits outward from the stationary doorframe |
| 30 | Door Open | `DoorOpenIcon` | Directional Gesture | Door leaf swings inward around its hinge edge |
| 31 | Panel Left | `PanelLeftIcon` | Directional Gesture | Left sidebar divider glides open inside the frame |
| 32 | Panel Right | `PanelRightIcon` | Directional Gesture | Right sidebar divider glides open inside the frame |
| 33 | Panel Top | `PanelTopIcon` | Directional Gesture | Top header divider glides downward inside the frame |
| 34 | Panel Bottom | `PanelBottomIcon` | Directional Gesture | Bottom drawer divider glides upward inside the frame |
| 35 | Sidebar | `SidebarIcon` | Part Split | Divider shifts open as the chevron leads right |
| 36 | Layout Grid | `LayoutGridIcon` | Part Split | Four grid tiles spread gently with crisp stagger |
| 37 | Layout List | `LayoutListIcon` | Part Split | List rows shift right in a calm causal cascade |
| 38 | Layout Dashboard | `LayoutDashboardIcon` | Part Split | Bento tiles gently separate outward with stagger |
| 39 | Columns 2 | `Columns2Icon` | Directional Gesture | Center vertical split slides left to resize columns |
| 40 | Rows 2 | `Rows2Icon` | Directional Gesture | Center horizontal split slides down to resize rows |
| 41 | Grid 3x3 | `Grid3x3Icon` | Part Split | Inner gridlines spread evenly while staying flush |
| 42 | Layers | `LayersIcon` | Part Split | Stacked planes fan vertically with causal stagger |
| 43 | App Window | `AppWindowIcon` | Part Split | Window titlebar dividers slide left smoothly |
| 44 | Split | `SplitIcon` | Part Split | Upper branch heads diverge outward from the stem |
| 45 | Navigation | `NavigationIcon` | Mechanical Axle | Pointer tilts and advances along its nose vector |
| 46 | Locate Fixed | `LocateFixedIcon` | Part Split | Crosshair ticks and inner reticle tighten to lock |
| 47 | Route | `RouteIcon` | Part Split | Destination marker focuses while origin relaxes |
| 48 | Signpost | `SignpostIcon` | Mechanical Axle | Sign plank tilts subtly around its center mount |
| 49 | Flag | `FlagIcon` | Mechanical Axle | Pennant catches a calm tilt from its anchored pole |
| 50 | Anchor | `AnchorIcon` | Mechanical Axle | Pendulum sway suspended from the top shackle ring |

</details>

<details>
<summary><strong>Media & Files</strong> (50 icons — `app/components/animated/AnimatedMediaFiles.tsx`)</summary>

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Pause | `PauseIcon` | Part Split | Bars breathe outward slightly around their midpoints. |
| 2 | Stop | `SquareStopIcon` | Directional Gesture | Crisp latch compression around center. |
| 3 | Skip Forward | `SkipForwardIcon` | Part Split | Triangle advances toward end bar and settles. |
| 4 | Skip Back | `SkipBackIcon` | Part Split | Triangle retreats toward start bar and settles. |
| 5 | Fast Forward | `FastForwardIcon` | Part Split | Staggered dual triangles sweep forward. |
| 6 | Rewind | `RewindIcon` | Part Split | Staggered dual triangles sweep backward. |
| 7 | Shuffle | `ShuffleIcon` | Part Split | Crossing tracks shift while arrowheads advance. |
| 8 | Repeat | `RepeatIcon` | Part Split | Upper and lower cycle arrows advance in unison. |
| 9 | Volume Low | `Volume1Icon` | Directional Gesture | Acoustic arc expands gently from the cone. |
| 10 | Mute | `VolumeXIcon` | Compound Badge | Cross snaps cleanly with subtle cone recoil. |
| 11 | Mic Off | `MicOffIcon` | Part Split · Draw | Slash draws diagonally across muted capsule. |
| 12 | Headphones | `HeadphonesIcon` | Directional Gesture | Subtle arch flex and lift on rest axis. |
| 13 | Speaker | `SpeakerIcon` | Directional Gesture | Woofer cone pulses once around its center. |
| 14 | Music | `MusicIcon` | Mechanical Axle | Beamed note tilts buoyantly around its base. |
| 15 | Radio | `RadioIcon` | Part Split | Inner and outer broadcast arcs radiate sequentially. |
| 16 | Video | `VideoIcon` | Mechanical Axle | Lens cone nods slightly off grounded body. |
| 17 | Film | `FilmIcon` | Transfer / Mask | Sprocket dividers advance inside clipped frame. |
| 18 | Image | `ImageIcon` | Transfer / Mask | Sun and ridge lift softly inside clipped frame. |
| 19 | Aperture | `ApertureIcon` | Mechanical Axle | Iris blades rotate one crisp 30° detent. |
| 20 | Focus | `FocusIcon` | Part Split | Corner brackets tighten inward around center. |
| 21 | File | `FileIcon` | Directional Gesture | Folded corner flexes gently from its crease. |
| 22 | File Text | `FileTextIcon` | Compound Badge | Text lines draw top-to-bottom with causal stagger. |
| 23 | File Plus | `FilePlusIcon` | Mechanical Axle | Plus glyph rotates a crisp 90° detent. |
| 24 | File Check | `FileCheckIcon` | Draw & Trace | Checkmark draws left-to-right on the page. |
| 25 | File Code | `FileCodeIcon` | Part Split | Angle brackets gently part outward. |
| 26 | File Search | `FileSearchIcon` | Directional Gesture | Magnifier sweeps smoothly across the document. |
| 27 | File Down | `FileDownIcon` | Transfer / Mask | Arrow descends within the clipped page bounds. |
| 28 | File Up | `FileUpIcon` | Transfer / Mask | Arrow lifts within the clipped page bounds. |
| 29 | Files | `FilesIcon` | Part Split | Stacked sheets separate gently in opposite directions. |
| 30 | Archive | `ArchiveIcon` | Part Split | Top lid lifts cleanly while box stays grounded. |
| 31 | Book Open | `BookOpenIcon` | Part Split · Hinge / Axle | Pages fan slightly outward around the spine. |
| 32 | Notebook | `NotebookIcon` | Part Split · Hinge / Axle | Spine rule and binding rings nudge left. |
| 33 | Clipboard | `ClipboardIcon` | Directional Gesture | Top clip lifts off the grounded board. |
| 34 | Clipboard Check | `ClipboardCheckIcon` | Compound Badge | Clip lifts as checkmark draws left-to-right. |
| 35 | Printer | `PrinterIcon` | Directional Gesture | Output sheet feeds smoothly downward. |
| 36 | Save | `SaveIcon` | Part Split · Draw | Metal shutter slides slightly into latched rest. |
| 37 | Code | `CodeIcon` | Part Split | Angle brackets gently breathe apart. |
| 38 | Code XML | `Code2Icon` | Part Split · Hinge / Axle | Brackets part while slash tilts slightly. |
| 39 | Braces | `BracesIcon` | Part Split | Curly braces expand outward symmetrically. |
| 40 | Brackets | `BracketsIcon` | Part Split | Square brackets part cleanly outward. |
| 41 | Git Branch | `GitBranchIcon` | Part Split · Draw | Branch path traces out to the target node. |
| 42 | Git Commit | `GitCommitIcon` | Directional Gesture | Center commit node locks in on its rail. |
| 43 | Git Merge | `GitMergeIcon` | Part Split · Draw | Merge curve draws smoothly into main trunk. |
| 44 | Pull Request | `GitPullRequestIcon` | Part Split · Draw | PR route traces down toward the target node. |
| 45 | Database | `DatabaseIcon` | Part Split | Platter rings settle sequentially along cylinder. |
| 46 | Server | `ServerIcon` | Part Split | Rack units separate slightly to breathe. |
| 47 | CPU | `CpuIcon` | Directional Gesture | Inner die pulses quietly inside anchored pins. |
| 48 | Hard Drive | `HardDriveIcon` | Part Split | Status LEDs blink sequentially on bay front. |
| 49 | Bug | `BugIcon` | Part Split · Hinge / Axle | Antennae and legs make a restrained twitch. |
| 50 | Command | `CommandIcon` | Directional Gesture | Quiet keycap press compression around center. |

</details>

<details>
<summary><strong>Communication & Users</strong> (50 icons — `app/components/animated/AnimatedCommUsers.tsx`)</summary>

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Message square | `MessageSquareIcon` | Mechanical Axle | Bubble lifts with subtle tail-pivot tilt |
| 2 | Message circle | `MessageCircleIcon` | Mechanical Axle | Round bubble lifts from its tail corner |
| 3 | Messages square | `MessagesSquareIcon` | Part Split | Front and back bubbles gently separate |
| 4 | Reply | `ReplyIcon` | Directional Gesture | Arrow glides left and settles back |
| 5 | Forward | `ForwardIcon` | Directional Gesture | Arrow glides right and settles back |
| 6 | Inbox | `InboxIcon` | Part Split | Tray settles as divider dips softly |
| 7 | Phone | `PhoneIcon` | Mechanical Axle | Single damped handset ring tilt |
| 8 | Phone call | `PhoneCallIcon` | Part Split · Hinge / Axle | Handset tilts as signal arcs ripple |
| 9 | Phone off | `PhoneOffIcon` | Part Split · Draw | Slash draws cleanly across dimmed handset |
| 10 | At sign | `AtSignIcon` | Part Split · Hinge / Axle | Outer tail rotates gently around center |
| 11 | Hash | `HashIcon` | Part Split | Bars slide orthogonally into alignment |
| 12 | Quote | `QuoteIcon` | Part Split | Marks lift slightly with causal stagger |
| 13 | RSS | `RssIcon` | Part Split | Feed arcs pulse outward from anchor dot |
| 14 | Podcast | `PodcastIcon` | Part Split | Broadcast arcs ripple around fixed mic |
| 15 | Megaphone | `MegaphoneIcon` | Mechanical Axle | Horn pivots upward from fixed grip |
| 16 | Bell off | `BellOffIcon` | Part Split · Draw | Slash draws across dimmed bell silhouette |
| 17 | Bell ring | `BellRingIcon` | Part Split · Hinge / Axle | Bell sways from crown with clapper lag |
| 18 | User | `UserIcon` | Directional Gesture | Head nods gently above anchored shoulders |
| 19 | User plus | `UserPlusIcon` | Mechanical Axle | Plus rotates one crisp quarter-turn detent |
| 20 | User check | `UserCheckIcon` | Draw & Trace | Checkmark draws left-to-right beside user |
| 21 | User X | `UserXIcon` | Compound Badge | Cross rotates crisply with slight scale |
| 22 | Users | `UsersIcon` | Directional Gesture | Secondary silhouette peeks smoothly right |
| 23 | Contact | `ContactIcon` | Part Split | Rings lift as inner avatar nods |
| 24 | Smile | `SmileIcon` | Part Split | Eyes blink calmly as smile lifts |
| 25 | Thumbs up | `ThumbsUpIcon` | Mechanical Axle | Upward affirmative tilt from wrist pivot |
| 26 | Thumbs down | `ThumbsDownIcon` | Mechanical Axle | Downward tilt from wrist pivot |
| 27 | Award | `AwardIcon` | Part Split | Medallion lifts while ribbons settle |
| 28 | Crown | `CrownIcon` | Directional Gesture | Crown lifts above anchored base line |
| 29 | Lock open | `LockOpenIcon` | Mechanical Axle | Shackle rises and tilts further open |
| 30 | Key | `KeyIcon` | Mechanical Axle | Key turns one smooth detent around bow |
| 31 | Key round | `KeyRoundIcon` | Mechanical Axle | Round key turns cleanly around bow center |
| 32 | Shield check | `ShieldCheckIcon` | Compound Badge | Checkmark draws inside firm shield |
| 33 | Shield alert | `ShieldAlertIcon` | Directional Gesture | Exclamation dips subtly inside shield |
| 34 | Fingerprint | `FingerprintIcon` | Part Split · Draw | Ridges draw outward with subtle stagger |
| 35 | Eye off | `EyeOffIcon` | Part Split · Draw | Eye compresses as slash draws across |
| 36 | Scan | `ScanIcon` | Part Split | Corner brackets tighten inward to lock |
| 37 | Shopping cart | `ShoppingCartIcon` | Directional Gesture | Cart glides forward smoothly and returns |
| 38 | Credit card | `CreditCardIcon` | Part Split · Hinge / Axle | Card lifts with subtle tilt and stripe nudge |
| 39 | Wallet | `WalletIcon` | Directional Gesture | Clasp flap tucks inward cleanly |
| 40 | Receipt | `ReceiptIcon` | Directional Gesture | Receipt feeds downward slightly |
| 41 | Tag | `TagIcon` | Mechanical Axle | Tag swings once from punched hole pivot |
| 42 | Percent | `PercentIcon` | Part Split | Rings slide inward along slash diagonal |
| 43 | Dollar sign | `DollarSignIcon` | Draw & Trace | S-curve draws around fixed vertical bar |
| 44 | Coins | `CoinsIcon` | Directional Gesture | Upper coin lifts gently off stack |
| 45 | Package | `PackageIcon` | Directional Gesture | Isometric parcel lifts with subtle scale |
| 46 | Truck | `TruckIcon` | Part Split | Truck glides forward with cab dip |
| 47 | Gift | `GiftIcon` | Mechanical Axle | Lid and bow lift cleanly off base |
| 48 | Store | `StoreIcon` | Directional Gesture | Awning settles smoothly over storefront |
| 49 | Briefcase | `BriefcaseIcon` | Part Split | Handle lifts slightly above grounded case |
| 50 | Handshake | `HandshakeIcon` | Mechanical Axle | Single calm grip press and settle |

</details>

<details>
<summary><strong>UI & System</strong> (50 icons — `app/components/animated/AnimatedUiSystem.tsx`)</summary>

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Minus | `MinusIcon` | Directional Gesture | Subtle horizontal compression |
| 2 | Check Check | `CheckCheckIcon` | Compound Badge | Staggered dual stroke draw |
| 3 | Circle Check | `CircleCheckIcon` | Draw & Trace | Grounded ring, checkmark draw |
| 4 | Circle Alert | `CircleAlertIcon` | Compound Badge | Stem drop and dot settle |
| 5 | Info | `InfoIcon` | Part Split · Draw | Stem lift and dot settle |
| 6 | Help Circle | `HelpCircleIcon` | Part Split · Hinge / Axle | Question curve gentle tilt |
| 7 | Ban | `BanIcon` | Draw & Trace | Diagonal slash draw-on |
| 8 | Filter | `FilterIcon` | Directional Gesture | Funnel settle and narrow |
| 9 | List Filter | `FunnelIcon` | Part Split | Staggered bar taper |
| 10 | Sort Asc | `SortAscIcon` | Part Split | Arrow lifts, bars fan |
| 11 | Sort Desc | `SortDescIcon` | Part Split | Arrow lowers, bars fan |
| 12 | Pin | `PinIcon` | Directional Gesture | Vertical anchor drop |
| 13 | Pin Off | `PinOffIcon` | Draw & Trace | Slash draws across pin |
| 14 | Unlink | `UnlinkIcon` | Part Split | Links part diagonally |
| 15 | Toggle Left | `ToggleLeftIcon` | Directional Gesture | Knob slides right on rail |
| 16 | Toggle Right | `ToggleRightIcon` | Directional Gesture | Knob slides left on rail |
| 17 | More Horizontal | `MoreHorizontalIcon` | Part Split | Staggered horizontal wave |
| 18 | More Vertical | `MoreVerticalIcon` | Part Split | Staggered vertical ripple |
| 19 | Grip Vertical | `GripVerticalIcon` | Part Split | Opposing column shear |
| 20 | Sliders Vertical | `SlidersVerticalIcon` | Part Split | Calibrated vertical rails |
| 21 | Wrench | `WrenchIcon` | Mechanical Axle | Jaw detent turn |
| 22 | Hammer | `HammerIcon` | Mechanical Axle | Handle swing pivot |
| 23 | Paintbrush | `PaintbrushIcon` | Mechanical Axle | Restrained brush sweep |
| 24 | Palette | `PaletteIcon` | Mechanical Axle | Gentle wrist tilt |
| 25 | Pipette | `PipetteIcon` | Mechanical Axle | Tip-anchored draw-up |
| 26 | Eraser | `EraserIcon` | Directional Gesture | Horizontal wipe stroke |
| 27 | Type | `TypeIcon` | Part Split | Top serif settle |
| 28 | Bold | `BoldIcon` | Directional Gesture | Subtle weight expansion |
| 29 | Align Left | `AlignLeftIcon` | Part Split | Left-anchored line reflow |
| 30 | Align Center | `AlignCenterIcon` | Part Split | Center-anchored reflow |
| 31 | Zoom In | `ZoomInIcon` | Directional Gesture | Lens expands subtly |
| 32 | Zoom Out | `ZoomOutIcon` | Directional Gesture | Lens compresses subtly |
| 33 | Crop | `CropIcon` | Part Split | Brackets close inward |
| 34 | Sun | `SunIcon` | Mechanical Axle | Rays half-step rotate |
| 35 | Moon | `MoonIcon` | Mechanical Axle | Calm crescent rock |
| 36 | Cloud | `CloudIcon` | Directional Gesture | Soft horizontal drift |
| 37 | Cloud Rain | `CloudRainIcon` | Part Split | Staggered raindrop fall |
| 38 | Wind | `WindIcon` | Part Split · Draw | Sequential gust draw |
| 39 | Snowflake | `SnowflakeIcon` | Mechanical Axle | Six-fold symmetry turn |
| 40 | Thermometer | `ThermometerIcon` | Directional Gesture | Subtle mercury rise |
| 41 | Umbrella | `UmbrellaIcon` | Mechanical Axle | Canopy breeze tilt |
| 42 | Timer | `TimerIcon` | Part Split · Hinge / Axle | Crown press, hand tick |
| 43 | Alarm Clock | `AlarmClockIcon` | Part Split · Hinge / Axle | Body tilt, hand advance |
| 44 | Hourglass | `HourglassIcon` | Mechanical Axle | Smooth half-turn flip |
| 45 | Activity | `ActivityIcon` | Draw & Trace | Waveform path draw |
| 46 | Trending Up | `TrendingUpIcon` | Part Split · Draw | Line draws, head lifts |
| 47 | Trending Down | `TrendingDownIcon` | Part Split · Draw | Line draws, head drops |
| 48 | Bar Chart | `BarChart3Icon` | Part Split | Baseline-anchored bars |
| 49 | Pie Chart | `PieChartIcon` | Directional Gesture | Wedge slides outward |
| 50 | Gauge | `GaugeIcon` | Mechanical Axle | Needle clockwise sweep |

</details>

<details>
<summary><strong>Batch 2A</strong> (50 icons — `app/components/animated/AnimatedBatch2A.tsx`)</summary>

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | A Arrow Down | `AArrowDownIcon` | Compound Badge | Letter scales down while arrow dips 2.6px |
| 2 | Alarm Clock Minus | `AlarmClockMinusIcon` | Compound Badge | Clock tilts -10° as minus latches |
| 3 | Align Horizontal Distribute | `AlignHorizontalDistributeCenterIcon` | Part Split | Bars separate ±1.4px along rails |
| 4 | Align Start Horizontal | `AlignStartHorizontalIcon` | Part Split | Bars snap -2.2px to top rail staggered |
| 5 | Align Vertical Space | `AlignVerticalSpaceAroundIcon` | Part Split | Rails part ±1.6px as block pulses |
| 6 | Anvil | `AnvilIcon` | Directional Gesture | Anvil strikes down 1.8px onto base |
| 7 | App Window X | `AppWindowXIcon` | Compound Badge | Close cross turns 90° detent |
| 8 | Arrow Big Down Dash | `ArrowBigDownDashIcon` | Part Split | Big arrow drives down 2.8px past dash |
| 9 | Arrow Down 1-0 | `ArrowDown10Icon` | Part Split | Arrow dips while 1 and 0 spread ±1.6px |
| 10 | Arrow Left From Line | `ArrowLeftFromLineIcon` | Transfer / Mask | Arrow launches -2.6px left through clip |
| 11 | Arrow Up From Dot | `ArrowUpFromDotIcon` | Part Split | Arrow launches -2.6px from pulsing dot |
| 12 | Arrows From Axis H | `ArrowsFromAxisHorizontalIcon` | Part Split | Opposed arrows push ±2px from axis |
| 13 | Asterism | `AsterismIcon` | Part Split · Hinge / Axle | Three stars turn 60° staggered |
| 14 | Axe | `AxeIcon` | Mechanical Axle | Chops from handle pivot -18° to +12° |
| 15 | Badge Check | `BadgeCheckIcon` | Compound Badge | Badge pulses 1.07 as check draws |
| 16 | Badge Percent | `BadgePercentIcon` | Part Split · Hinge / Axle | Seal rotates 45° detent over percent |
| 17 | Badge X | `BadgeXIcon` | Compound Badge | Cross turns 90° inside pulsing badge |
| 18 | Banknote | `BanknoteIcon` | Part Split · Hinge / Axle | Bill lifts -1.6px tilting -6° |
| 19 | Baseline | `BaselineIcon` | Part Split · Draw | Letter lifts -1.8px as baseline draws |
| 20 | Battery Medium | `BatteryMediumIcon` | Part Split | Charge bars rise staggered from base |
| 21 | Bed Single | `BedSingleIcon` | Directional Gesture | Mattress settles +1.6px into frame |
| 22 | Bell Dot | `BellDotIcon` | Part Split · Hinge / Axle | Bell sways from crown as dot pulses |
| 23 | Biceps Flexed | `BicepsFlexedIcon` | Mechanical Axle | Arm flexes -8° with 1.06 lift |
| 24 | Blend | `BlendIcon` | Part Split | Circles converge ±1.8px diagonally |
| 25 | Bolt | `BoltIcon` | Mechanical Axle | Hex nut turns one 60° detent |
| 26 | Book Check | `BookCheckIcon` | Compound Badge | Book tilts -4° as check draws |
| 27 | Book Image | `BookImageIcon` | Part Split · Draw | Sun lifts as mountain line draws |
| 28 | Book Text | `BookTextIcon` | Part Split · Draw | Text rules draw sequentially |
| 29 | Bookmark Off | `BookmarkOffIcon` | Part Split · Draw | Ribbon dips 1.4px as slash draws |
| 30 | Bot Off | `BotOffIcon` | Part Split · Draw | Head shakes ±6° as slash draws |
| 31 | Box Dashed | `BoxDashedIcon` | Compound Badge | Lid lifts -1.6px above dashed base |
| 32 | Brain Cog | `BrainCogIcon` | Mechanical Axle | Inner cog rotates 45° detent |
| 33 | Briefcase Medical | `BriefcaseMedicalIcon` | Part Split | Handle lifts -2px as cross pulses |
| 34 | Bubbles | `BubblesIcon` | Part Split | Bubbles drift upward staggered |
| 35 | Bus | `BusIcon` | Directional Gesture | Bus glides forward +2.2px and settles |
| 36 | Calendar Arrow Down | `CalendarArrowDownIcon` | Directional Gesture | Badge arrow dips +2.4px |
| 37 | Calendar Chevrons Right | `CalendarChevronsRightIcon` | Compound Badge | Chevrons advance +2.2px staggered |
| 38 | Calendar Plus | `CalendarPlusIcon` | Draw & Trace | Plus turns 90° detent |
| 39 | Calendars | `CalendarsIcon` | Part Split | Front and back cards fan ±1.4px |
| 40 | Candy Off | `CandyOffIcon` | Part Split · Draw | Candy twists as slash draws |
| 41 | Car Front | `CarFrontIcon` | Directional Gesture | Chassis lifts -1.6px on tires |
| 42 | Carets From Axis V | `CaretsFromAxisVerticalIcon` | Part Split | Carets push ±2px outward from axis |
| 43 | Case Lower | `CaseLowerIcon` | Part Split | Glyphs hop -1.6px staggered |
| 44 | CCTV Off | `CctvOffIcon` | Part Split · Draw | Camera pans -10° as slash draws |
| 45 | Chart Bell Curve | `ChartBellCurveIcon` | Draw & Trace | Bell curve draws left-to-right |
| 46 | Chart Network | `ChartNetworkIcon` | Part Split · Draw | Edges draw as nodes pop staggered |
| 47 | Chart Radar | `ChartRadarIcon` | Directional Gesture | Data polygon expands 1.09 on spokes |
| 48 | Chess King | `ChessKingIcon` | Mechanical Axle | Crown lifts -2px tilting -6° |
| 49 | Chevrons Down Up | `ChevronsDownUpOffsetIcon` | Part Split | Chevrons converge ±2px vertically |
| 50 | Chevrons Right Left | `ChevronsRightLeftOffsetIcon` | Part Split | Chevrons converge ±2px horizontally |

</details>

<details>
<summary><strong>Batch 2B</strong> (50 icons — `app/components/animated/AnimatedBatch2B.tsx`)</summary>

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Cigarette | `CigaretteIcon` | Part Split · Draw | Smoke wisps rise and draw |
| 2 | Circle Arrow Left | `CircleArrowLeftIcon` | Part Split | Ring pulses, arrow slides left |
| 3 | Circle Chevron Left | `CircleChevronLeftIcon` | Compound Badge | Ring pulses, chevron nudges left |
| 4 | Circle Dashed Check | `CircleDashedCheckIcon` | Compound Badge | Dashed ring turns, check draws |
| 5 | Circle Euro | `CircleEuroIcon` | Part Split · Draw | Euro arc draws, bar slides |
| 6 | Circle Letter C | `CircleLetterCIcon` | Part Split · Draw | Ring pulses, C stroke draws |
| 7 | Circle Letter J | `CircleLetterJIcon` | Part Split · Draw | Ring pulses, J stroke draws |
| 8 | Circle Letter Q | `CircleLetterQIcon` | Part Split | Inner O scales, tail extends |
| 9 | Circle Letter Y | `CircleLetterYIcon` | Part Split · Draw | Ring pulses, Y stroke draws |
| 10 | Circle Pile | `CirclePileIcon` | Part Split | Pyramid dots ripple upward |
| 11 | Circle Small Off | `CircleSmallOffIcon` | Part Split · Draw | Ring tightens, slash draws |
| 12 | Circles Small | `CirclesSmallIcon` | Part Split | Overlapping rings drift apart |
| 13 | Clipboard Copy | `ClipboardCopyIcon` | Directional Gesture | Copy arrow glides into board |
| 14 | Clipboard X | `ClipboardXIcon` | Compound Badge | Staggered cross stroke draw |
| 15 | Clock 5 | `Clock5Icon` | Mechanical Axle | Hands advance 30-degree detent |
| 16 | Clock Arrow Up | `ClockArrowUpIcon` | Part Split · Hinge / Axle | Hands tick, arrow lifts up |
| 17 | Cloud Backup | `CloudBackupIcon` | Mechanical Axle | Backup loop turns 90 degrees |
| 18 | Cloud Lightning | `CloudLightningIcon` | Compound Badge | Cloud lifts, bolt strikes down |
| 19 | Cloud Sync | `CloudSyncIcon` | Mechanical Axle | Sync arrows turn 90 degrees |
| 20 | Columns 2 Plus Right | `Columns2PlusRightIcon` | Draw & Trace | Plus glyph turns 90 degrees |
| 21 | Cone | `ConeIcon` | Mechanical Axle | Base-anchored cone tilt |
| 22 | Copy Check | `CopyCheckIcon` | Compound Badge | Back sheet shifts, check draws |
| 23 | Corner Left Up | `CornerLeftUpIcon` | Compound Badge | Path draws, head lifts up |
| 24 | Credit Card Plus | `CreditCardPlusIcon` | Draw & Trace | Plus glyph turns 90 degrees |
| 25 | Cupcake | `CupcakeIcon` | Compound Badge | Frosting and cherry lift |
| 26 | Database Cog | `DatabaseCogIcon` | Directional Gesture | Cog rotates 45-degree detent |
| 27 | Decimals Arrow Right | `DecimalsArrowRightIcon` | Directional Gesture | Arrow glides right |
| 28 | Diamond Minus | `DiamondMinusIcon` | Compound Badge | Diamond pulses, minus compresses |
| 29 | Dice 6 | `Dice6Icon` | Mechanical Axle | Die tilts 18-degree detent |
| 30 | Divide | `DivideIcon` | Part Split | Dots part, bar compresses |
| 31 | Door Closed | `DoorClosedIcon` | Directional Gesture | Door hinges slightly open |
| 32 | Drama | `DramaIcon` | Part Split · Hinge / Axle | Masks sway in opposition |
| 33 | Duck | `DuckIcon` | Mechanical Axle | Duck bobs forward on water |
| 34 | Eclipse | `EclipseIcon` | Mechanical Axle | Shadow arc turns 20 degrees |
| 35 | Ellipse | `EllipseIcon` | Mechanical Axle | Oval tilts 18 degrees |
| 36 | Euro | `EuroIcon` | Part Split | Dual bars slide right |
| 37 | Face Grinning | `FaceGrinningIcon` | Part Split | Eyes blink, grin expands |
| 38 | Fence | `FenceIcon` | Part Split · Draw | Rails draw across anchored posts |
| 39 | File Chart Column | `FileChartColumnIcon` | Part Split | Bars rise from baseline y=18 |
| 40 | File Database | `FileDatabaseIcon` | Directional Gesture | Database stack lifts from file |
| 41 | File Key | `FileKeyIcon` | Mechanical Axle | Key turns from bow pivot |
| 42 | File Pen Line | `FilePenLineIcon` | Compound Badge | Pen glides, line extends |
| 43 | File Spreadsheet | `FileSpreadsheetIcon` | Part Split · Draw | Staggered row cell draw |
| 44 | File Video Camera | `FileVideoCameraIcon` | Mechanical Axle | Camera tilts up and lifts |
| 45 | Fishing Hook | `FishingHookIcon` | Mechanical Axle | Hook swings from eyelet pivot |
| 46 | Flask Conical | `FlaskConicalIcon` | Part Split · Hinge / Axle | Flask tilts, liquid stays level |
| 47 | Folder Box | `FolderBoxIcon` | Directional Gesture | Box lifts above folder corner |
| 48 | Folder Git | `FolderGitIcon` | Part Split · Draw | Node scales, branches draw |
| 49 | Folder Network | `FolderNetworkIcon` | Part Split · Draw | Folder lifts, bus lines draw |
| 50 | Folder Search 2 | `FolderSearch2Icon` | Directional Gesture | Lens sweeps inside folder |

</details>

<details>
<summary><strong>Batch 2C</strong> (50 icons — `app/components/animated/AnimatedBatch2C.tsx`)</summary>

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Folders | `FoldersIcon` | Part Split | Front and back folders separate diagonally |
| 2 | Fuel | `FuelIcon` | Part Split · Hinge / Axle | Nozzle hose lifts slightly while gauge line shifts down |
| 3 | Gallery Vertical | `GalleryVerticalIcon` | Part Split | Center frame expands as top and bottom bars part |
| 4 | Gem | `GemIcon` | Part Split · Draw | Gem lifts slightly with crisp facet emphasis |
| 5 | Git Compare | `GitCompareIcon` | Part Split · Draw | Branches nudge apart as commit nodes enlarge slightly |
| 6 | Git PR Create Arrow | `GitPullRequestCreateArrowIcon` | Part Split · Draw | Arrow shifts left while plus rotates 90 degrees |
| 7 | Globe Code | `GlobeCodeIcon` | Part Split · Hinge / Axle | Globe rotates slightly as code brackets spread outward |
| 8 | Graduation Cap | `GraduationCapIcon` | Compound Badge | Mortarboard lifts and tilts while tassel swings |
| 9 | Grid 2x2 Plus | `Grid2x2PlusIcon` | Compound Badge | Plus rotates 90 degrees as grid settles gently |
| 10 | Grip Horizontal | `GripHorizontalIcon` | Directional Gesture | Top and bottom dot rows part with staggered travel |
| 11 | Hammer Ball Peen | `HammerBallPeenIcon` | Mechanical Axle | Hammer pivots back cleanly from its handle end |
| 12 | Hand Metal | `HandMetalIcon` | Mechanical Axle | Hand tilts up from the wrist in a crisp nod |
| 13 | Hard Hat | `HardHatIcon` | Part Split | Helmet dome lifts slightly above the grounded brim |
| 14 | Heading 4 | `Heading4Icon` | Part Split | Digit lifts into emphasis as H shifts subtly left |
| 15 | Heart Off | `HeartOffIcon` | Part Split · Draw | Heart recedes softly behind the diagonal slash |
| 16 | Hiking Stick | `HikingStickIcon` | Mechanical Axle | Stick tilts forward from its planted bottom tip |
| 17 | Hotel | `HotelIcon` | Compound Badge | Entrance doors settle as window rows blink calmly |
| 18 | House Plus | `HousePlusIcon` | Compound Badge | Plus rotates 90 degrees as the doorway settles |
| 19 | ID Card Lanyard | `IdCardLanyardIcon` | Mechanical Axle | Badge swings gently from its top lanyard anchor |
| 20 | Image Up | `ImageUpIcon` | Transfer / Mask | Upload arrow rises cleanly inside its clipped region |
| 21 | Iteration CCW | `IterationCcwIcon` | Part Split · Hinge / Axle | Arc rotates counter-clockwise as arrow advances right |
| 22 | Kayak | `KayakIcon` | Part Split · Hinge / Axle | Paddle rotates across the gently tilting hull |
| 23 | Lamp Ceiling | `LampCeilingIcon` | Part Split · Hinge / Axle | Shade sways from ceiling mount as bulb pulses subtly |
| 24 | Laptop | `LaptopIcon` | Part Split | Lid folds gently toward its anchored base hinge |
| 25 | Layer Arrow Down | `LayerArrowDownIcon` | Part Split | Top layer lifts slightly while arrow presses downward |
| 26 | Layout Arrow Right | `LayoutArrowRightIcon` | Part Split | Tiles and arrow slide right in causal sequence |
| 27 | Leaf | `LeafIcon` | Mechanical Axle | Leaf sways softly from its lower stem anchor |
| 28 | Letter A | `LetterAIcon` | Part Split | Crossbar lifts subtly as the frame gains emphasis |
| 29 | Letter J | `LetterJIcon` | Mechanical Axle | Hook swings softly from its top anchor point |
| 30 | Letter R | `LetterRIcon` | Part Split · Hinge / Axle | Diagonal leg steps outward while stem steadies |
| 31 | Letter Y | `LetterYIcon` | Part Split | Upper arms widen slightly as stem settles down |
| 32 | Lightbulb | `LightbulbIcon` | Part Split | Bulb expands gently while base rings soften |
| 33 | Line Squiggle | `LineSquiggleIcon` | Draw & Trace | Wavy stroke shifts right with subtle expansion |
| 34 | List Check | `ListCheckIcon` | Compound Badge | Lines stagger right as checkmark enlarges cleanly |
| 35 | List Indent Decrease | `ListIndentDecreaseIcon` | Part Split | Arrow and lines slide left in staggered sequence |
| 36 | List Sort Descending | `ListSortDescendingIcon` | Part Split | Top and bottom bars cross toward sorted order |
| 37 | Loader | `LoaderIcon` | Mechanical Axle | Spokes advance one crisp 45-degree detent |
| 38 | Lollipop | `LollipopIcon` | Mechanical Axle | Swirl head turns one smooth 90-degree detent |
| 39 | Mail Minus | `MailMinusIcon` | Compound Badge | Flap lifts subtly as the minus stroke steadies |
| 40 | Mails | `MailsIcon` | Compound Badge | Front and back envelopes separate cleanly |
| 41 | Map Pin Minus Inside | `MapPinMinusInsideIcon` | Compound Badge | Pin lifts off its point while minus contracts |
| 42 | Map Pin X Inside | `MapPinXInsideIcon` | Part Split · Hinge / Axle | Pin lifts off its point as X rotates 90 degrees |
| 43 | Margin Top | `MarginTopIcon` | Part Split | Content block slides down away from the top rule |
| 44 | Memory Stick | `MemoryStickIcon` | Part Split | Module lifts cleanly from its contact pins |
| 45 | Message Circle More | `MessageCircleMoreIcon` | Directional Gesture | Typing dots ripple upward in left-to-right sequence |
| 46 | Message Square Code | `MessageSquareCodeIcon` | Part Split | Code brackets slide outward inside the bubble |
| 47 | Message Square More | `MessageSquareMoreIcon` | Directional Gesture | Typing dots ripple upward in left-to-right sequence |
| 48 | Messages Circle | `MessagesCircleIcon` | Part Split | Paired chat bubbles separate softly outward |
| 49 | Milestone | `MilestoneIcon` | Mechanical Axle | Signpost arrow shifts right and tilts on its pole |
| 50 | Monitor Check | `MonitorCheckIcon` | Directional Gesture | Checkmark lifts into crisp emphasis on the screen |

</details>

<details>
<summary><strong>Batch 2D</strong> (50 icons — `app/components/animated/AnimatedBatch2D.tsx`)</summary>

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Monitor Play | `MonitorPlayIcon` | Directional Gesture | Play presses right & scales 1.1x inside MonitorPlayLu. |
| 2 | Mop | `MopIcon` | Mechanical Axle | Mop sweeps side-to-side around handle pivot (22,2). |
| 3 | Mouse | `MouseIcon` | Directional Gesture | Scroll wheel ticks smoothly down inside MouseLu. |
| 4 | Mouse Right | `MouseRightIcon` | Directional Gesture | Right-click dot presses down & scales 1.12x. |
| 5 | Move Down Right | `MoveDownRightIcon` | Directional Gesture | Arrow glides 2.4px down-right and returns. |
| 6 | Nepali Rupee | `NepaliRupeeIcon` | Compound Badge | Top bar, stem, and curve draw in sequence. |
| 7 | Notebook Pen | `NotebookPenIcon` | Mechanical Axle | Pen rocks cleanly across the notebook corner. |
| 8 | Octagon | `OctagonIcon` | Mechanical Axle | Single 45° detent around center pivot (12,12). |
| 9 | Orbit | `OrbitIcon` | Mechanical Axle | Outer arcs and planets orbit 45° around core. |
| 10 | Package Plus | `PackagePlusIcon` | Compound Badge | Plus strokes draw cleanly beside anchored box. |
| 11 | Panda | `PandaIcon` | Mechanical Axle | Head tilts playfully -9° with gentle lift. |
| 12 | Panel Right Close | `PanelRightCloseIcon` | Part Split | Divider and chevron slide right to close panel. |
| 13 | Panels Right Bottom | `PanelsRightBottomIcon` | Part Split | Split rails shift right and down symmetrically. |
| 14 | Party Popper | `PartyPopperIcon` | Compound Badge | Cone kicks back while confetti arcs lift up-right. |
| 15 | Pencil Off | `PencilOffIcon` | Draw & Trace | Diagonal slash draws across static PencilOffLu. |
| 16 | Person Ellipse | `PersonEllipseIcon` | Part Split | Figure lifts cleanly as floor ellipse widens. |
| 17 | Person Walking Stick | `PersonWalkingStickIcon` | Mechanical Axle | Figure leans forward 8° along stride axis. |
| 18 | Phone Log | `PhoneLogIcon` | Part Split · Draw | Two log bars draw left-to-right with stagger. |
| 19 | Piggy Bank | `PiggyBankIcon` | Directional Gesture | Body presses gently down on legs pivot (12,20). |
| 20 | Plane Landing | `PlaneLandingIcon` | Mechanical Axle | Plane glides down onto anchored runway line. |
| 21 | Plug | `PlugIcon` | Directional Gesture | Plug body pushes down 2.2px onto anchored cord. |
| 22 | Popcorn | `PopcornIcon` | Directional Gesture | Popcorn crown lifts -2.2px and expands 1.07x. |
| 23 | Printer X | `PrinterXIcon` | Compound Badge | Sheet nudges down as cancel cross draws in. |
| 24 | Radar | `RadarIcon` | Mechanical Axle | Sweep arm turns 90° around center pivot (12,12). |
| 25 | Rat | `RatIcon` | Mechanical Axle | Body shifts forward with playful -8° tilt. |
| 26 | Receipt Swiss Franc | `ReceiptSwissFrancIcon` | Part Split · Draw | Receipt drops 1.5px as franc symbol draws. |
| 27 | Rectangle Horizontal Play | `RectangleHorizontalPlayIcon` | Directional Gesture | Play triangle advances 1.6px & scales 1.1x. |
| 28 | Refresh CCW Dot | `RefreshCcwDotIcon` | Part Split · Hinge / Axle | Arrows turn -120° CCW detent around center dot. |
| 29 | Replace | `ReplaceIcon` | Directional Gesture | Arrow drops 2px toward target square below. |
| 30 | Rocking Chair | `RockingChairIcon` | Mechanical Axle | Chair rocks smoothly along base pivot (12,20). |
| 31 | Rotate CW Fading Clock | `RotateCwFadingClockIcon` | Part Split · Hinge / Axle | Arc rotates 45° CW as hands advance 90°. |
| 32 | Rows 3 | `Rows3Icon` | Part Split | Row dividers expand symmetrically by ±1.6px. |
| 33 | Sandwich | `SandwichIcon` | Directional Gesture | Top bun lifts -2.2px above grounded layers. |
| 34 | Save Plus | `SavePlusIcon` | Compound Badge | Shutter presses down as plus strokes draw in. |
| 35 | Scan Heart | `ScanHeartIcon` | Part Split | Scan frame widens 1.07x as heart pulses 1.12x. |
| 36 | Scooter | `ScooterIcon` | Part Split · Hinge / Axle | Scooter glides 2.2px forward as wheels spin 90°. |
| 37 | Scroll Text | `ScrollTextIcon` | Part Split · Draw | Scroll lines draw cleanly left-to-right. |
| 38 | Section | `SectionIcon` | Part Split | Interlocked S-curves part gently by ±1.4px. |
| 39 | Server Off | `ServerOffIcon` | Draw & Trace | Diagonal slash draws across anchored chassis. |
| 40 | Shield Arrow Right Enter | `ShieldArrowRightEnterIcon` | Transfer / Mask | Arrow enters 2.4px inside clipped shield. |
| 41 | Shield Lock | `ShieldLockIcon` | Directional Gesture | Padlock shackle lifts cleanly above shield body. |
| 42 | Ship | `ShipIcon` | Part Split · Hinge / Axle | Hull rocks gently over drifting wave line. |
| 43 | Shower Head | `ShowerHeadIcon` | Directional Gesture | Droplets travel along spray vector with soft fade. |
| 44 | Signal High | `SignalHighIcon` | Part Split | Bars rise sequentially from baseline y=20. |
| 45 | Sixteenth Notes | `SixteenthNotesIcon` | Mechanical Axle | Beamed notes sway rhythmically from top bar. |
| 46 | Snail | `SnailIcon` | Part Split · Hinge / Axle | Snail slides forward 2px with turning shell. |
| 47 | Sparkle | `SparkleIcon` | Mechanical Axle | Star turns 45° detent and brightens to 1.1x. |
| 48 | Spotlight | `SpotlightIcon` | Part Split · Draw | Fixture tilts -10° as light rays draw outward. |
| 49 | Square Arrow Down Left Enter | `SquareArrowDownLeftEnterIcon` | Transfer / Mask | Arrow enters down-left inside clipped frame. |
| 50 | Square Arrow Right | `SquareArrowRightIcon` | Transfer / Mask | Arrow glides 2.4px right inside clipped frame. |

</details>

<details>
<summary><strong>Batch 2E</strong> (50 icons — `app/components/animated/AnimatedBatch2E.tsx`)</summary>

| # | Icon | Component | Style Pattern | How It Is Animated |
| ---: | :--- | :--- | :--- | :--- |
| 1 | Square Arrow Up Left Exit | `SquareArrowUpLeftExitIcon` | Directional Gesture | Arrow launches -2.2px up-left out of the frame opening |
| 2 | Square Axis Horizontal | `SquareAxisHorizontalIcon` | Part Split | Brackets separate ±1.4px while center axis tightens |
| 3 | Square Chevron Left | `SquareChevronLeftIcon` | Directional Gesture | Chevron shifts -2.2px left inside anchored frame |
| 4 | Square Dashed | `SquareDashedIcon` | Mechanical Axle | Dashed square turns one crisp 90° detent |
| 5 | Square Dashed Top Solid | `SquareDashedTopSolidIcon` | Directional Gesture | Dashed sides settle 1.5px down from solid top edge |
| 6 | Square Function | `SquareFunctionIcon` | Part Split | Function glyph lifts -1.4px as crossbar extends |
| 7 | Square Letter E | `SquareLetterEIcon` | Part Split | Letter E scales 1.1× with extending middle bar |
| 8 | Square Letter M | `SquareLetterMIcon` | Directional Gesture | Letter M emphasizes cleanly at 1.1× scale |
| 9 | Square Letter T | `SquareLetterTIcon` | Part Split | Top crossbar settles 1.5px as stem compresses |
| 10 | Square List | `SquareListIcon` | Part Split | Three list rows step right +1.5px in causal stagger |
| 11 | Square Padding Left | `SquarePaddingLeftIcon` | Directional Gesture | Left padding guide slides +2.6px inward |
| 12 | Square Pi | `SquarePiIcon` | Part Split · Hinge / Axle | Pi symbol scales 1.09× with subtle right-leg swing |
| 13 | Square Scissors | `SquareScissorsIcon` | Part Split · Hinge / Axle | Blades snip ±13° around center hinge (12,12) |
| 14 | Square Text | `SquareTextIcon` | Part Split | Three lines reflow width staggered from left margin |
| 15 | Square Text Align Top Left | `SquareTextAlignTopLeftIcon` | Directional Gesture | Lines snap -1.4px toward top-left corner |
| 16 | Squares Unite | `SquaresUniteIcon` | Mechanical Axle | United shape scales 1.07× with 9° twist |
| 17 | Star Check | `StarCheckIcon` | Compound Badge | Star tilts -8° as check draws smoothly |
| 18 | Step Forward | `StepForwardIcon` | Directional Gesture | Triangle drives +2.4px right from anchored bar |
| 19 | Sticky Note X | `StickyNoteXIcon` | Compound Badge | Fold lifts 8° as X turns a 90° detent |
| 20 | Stroke Line Cap Square | `StrokeLineCapSquareIcon` | Part Split | Dash segments advance +2px staggered in sequence |
| 21 | Sun Medium | `SunMediumIcon` | Part Split · Hinge / Axle | Core scales 1.1× while rays turn 45° detent |
| 22 | Switch Camera | `SwitchCameraIcon` | Part Split | Arrows slide ±1.8px opposite as lens pulses 1.12× |
| 23 | Table Columns Split | `TableColumnsSplitIcon` | Part Split | Columns part ±1.5px around rising center seam |
| 24 | Tablets | `TabletsIcon` | Part Split · Hinge / Axle | Tablets counter-rotate ±20° around their centers |
| 25 | Tally 5 | `Tally5Icon` | Draw & Trace | Fifth diagonal slash draws across the four marks |
| 26 | Test Tube Diagonal | `TestTubeDiagonalIcon` | Part Split · Hinge / Axle | Tube tilts -16° while liquid line stays level |
| 27 | Text Cursor | `TextCursorIcon` | Directional Gesture | I-beam cursor advances +2.2px right |
| 28 | Thermometer Snowflake | `ThermometerSnowflakeIcon` | Part Split | Snowflake rotates -16° as bulb pulses 1.07× |
| 29 | Ticket Slash | `TicketSlashIcon` | Part Split · Draw | Ticket tilts -6° while center slash draws |
| 30 | Tombstone | `TombstoneIcon` | Part Split | Inscription lines pulse cleanly inside stone arch |
| 31 | Touchpad Off | `TouchpadOffIcon` | Draw & Trace | Diagonal off slash draws across touchpad |
| 32 | Train Front | `TrainFrontIcon` | Part Split | Cab lifts -1.6px on rails as headlights brighten |
| 33 | Tree Deciduous | `TreeDeciduousIcon` | Mechanical Axle | Canopy sways -10° from trunk base (12,22) |
| 34 | Triangle Right | `TriangleRightIcon` | Directional Gesture | Triangle glides +1.6px right and scales 1.06× |
| 35 | Tv | `TvIcon` | Mechanical Axle | Rabbit-ear antenna tilts -14° from top mount |
| 36 | Ungroup | `UngroupIcon` | Part Split | Layers separate ±1.6px along diagonal axis |
| 37 | User Group | `UserGroupIcon` | Compound Badge | Side members step ±1.5px outward around center lead |
| 38 | User Round Check | `UserRoundCheckIcon` | Compound Badge | User shifts -1.4px left as check draws smoothly |
| 39 | User Round Plus | `UserRoundPlusIcon` | Compound Badge | User shifts -1.4px left as plus turns 90° detent |
| 40 | User Shield | `UserShieldIcon` | Part Split | User shifts -1.4px left as shield scales 1.1× |
| 41 | Van | `VanIcon` | Directional Gesture | Van drives +2px forward along baseline |
| 42 | Venus | `VenusIcon` | Mechanical Axle | Symbol tilts -12° from bottom stem anchor |
| 43 | Virus Off | `VirusOffIcon` | Part Split · Draw | Virus rotates 12° as diagonal slash draws |
| 44 | Wallet Minimal | `WalletMinimalIcon` | Part Split | Body emphasizes 1.06× while clasp slides -1.8px |
| 45 | Watch | `WatchIcon` | Mechanical Axle | Watch hands advance 45° detent around center |
| 46 | Webcam Off | `WebcamOffIcon` | Draw & Trace | Diagonal off slash draws across camera lens |
| 47 | Whistle | `WhistleIcon` | Compound Badge | Whistle tilts -14° as mouthpiece detent presses |
| 48 | Wifi Sync | `WifiSyncIcon` | Compound Badge | Sync arrows turn 120° detent as outer arc breathes |
| 49 | Wrench Off | `WrenchOffIcon` | Part Split · Draw | Wrench tilts -12° as diagonal slash draws |
| 50 | Zodiac Leo | `ZodiacLeoIcon` | Part Split · Draw | Loop pulses 1.12× as crest arch draws cleanly |

</details>
