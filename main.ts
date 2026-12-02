import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A classic pound-for-pound banana cake in at most 1000 characters.
const LIMIT = 1000;
const text = [
  "One-Pound Banana Cake",
  "1 lb (454 g) each: plain flour, soft butter, sugar, eggs (about 9) and very ripe peeled bananas, mashed. Plus 2 tsp (10 g) baking powder, 1/2 tsp (3 g) salt.",
  "1. Heat oven to 350°F (175°C). Grease and line a 9x13 in pan.",
  "2. Beat butter and sugar 4 min until pale and fluffy.",
  "3. Beat in eggs one at a time, with a spoon of the flour after each.",
  "4. Fold in bananas, then flour, baking powder and salt, just until no streaks remain.",
  "5. Bake 55-65 min, until deep golden, springy, and a skewer comes out clean. Cool 20 min in the pan.",
  "A tender buttery crumb, crackly golden top, warm caramel-banana smell.",
  "Variations: (1) Brown-butter pecan: brown the butter, chill soft, add 1 cup toasted pecans. (2) Chocolate ripple: swirl 4 oz (113 g) melted dark chocolate on top.",
  "Tips: (1) Moist: stop mixing at the last flour streak. (2) Even rise: room-temp eggs and butter, level the batter, bake mid-rack. (3) Flavour: black-speckled bananas, mashed with the salt 10 min ahead.",
].join("\n");

const n = [...text].length;
if (n < 1 || n > LIMIT) throw new Error(`entry is ${n} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
