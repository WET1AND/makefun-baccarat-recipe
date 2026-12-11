// Baccarat Rouge 540 at home: an original recipe from public notes.
import { mkdirSync, writeFileSync } from "node:fs";

const parts = [
  "Inspired-by Baccarat Rouge 540, 30 ml at about 18%: materials from perfume-supply shops — saffron tincture, jasmine absolute (10%), ambroxan, a woody-amber material, fir balsam, cedarwood oil, ethyl maltol for sugar-cane sweetness, and low-atranol oakmoss absolute.",
  "In a vial combine 0.90 ml ambroxan (10% in DPG), 0.70 ml woody amber, 0.45 ml ethyl maltol (10% in alcohol), 0.35 ml jasmine absolute 10%, 0.25 ml saffron tincture, 0.20 ml fir balsam, 0.18 ml cedarwood and 0.08 ml oakmoss.",
  "Stir, rest 48 hours, then top up to 30 ml with 96% perfumer's alcohol (about 18% strength); macerate 21 days in the dark, shaking daily, then chill and filter if needed.",
  "Wear 1-2 sprays on pulse points — it projects, so do not overspray. Patch-test first, keep away from flame and eyes, ventilate while blending, label, and store cool and dark. An original blend from public notes, not the commercial formula.",
];
const text = parts.join(" ");
if (text.length > 999) throw new Error("entry too long: " + text.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text.length, text);
