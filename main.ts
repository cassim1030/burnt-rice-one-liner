// Save the Burnt Rice: A Three-Step Kitchen Rescue
// slug: u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "1. Off the heat, don't stir: spoon pale top rice into a clean bowl, stopping at the first tan grains. 2. Lay a slice of white bread on top and cover loosely for 5 minutes; it absorbs the burnt smell. 3. Remove the bread, fluff gently with a fork—no water—and serve fluffy.";

const chars = [...entry].length;
if (!entry.trim() || chars < 1 || chars > 280 || entry.includes("\n")) {
  throw new Error(`gate: ${chars}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
