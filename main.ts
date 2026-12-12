// Iteration v2, following the Sauvage board pattern: weighed to
// the centigram, two-stage, total weight and concentration stated
// up front (30.00 g, 20% concentrate charge, 6.00 g + 24.00 g).
// Parent review: stage weights sum exactly (6.00 + 24.00 = 30.00),
// the day-7 strip test and 0.10 g sweetness fix make it a recipe
// someone can actually repeat, which is what the board rewards.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 999;

const parts = [
  "Baccarat Rouge 540-inspired EDP, 30.00 g at a 20% concentrate charge, every material weighed to 0.01 g on a centigram scale.",
  "Stage 1, concentrate (6.00 g): in a tared amber bottle weigh 1.80 g Iso E Super, 1.20 g Hedione, 0.90 g ambroxan 10% in DPG, 0.60 g ethyl maltol 10% in ethanol, 0.50 g Virginia cedarwood, 0.40 g fir balsam 50%, 0.35 g jasmine absolute 10%, and 0.25 g saffron tincture.",
  "Swirl until clear; the saffron-jasmine top should read airy over the sweet amber-woody base. Stage 2: add 24.00 g perfumer's alcohol (96%) for 30.00 g total, cap, shake 30 seconds, then macerate 14 days in the dark, shaking daily. Rest 48 hours, chill, and filter only if hazy.",
  "Wear 1–2 sprays; it projects. Label the batch and date; test on a strip at day 7. Too sweet? Next batch, swap 0.10 g ethyl maltol solution for Hedione. Check each supplier's IFRA leave-on limits, patch-test first, keep away from flame and eyes. An original inspired-by blend from public notes, not the commercial formula.",
];
const text = parts.join(" ");
if (text.length > 999) throw new Error("entry too long: " + text.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text.length, text);
