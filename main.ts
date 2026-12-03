import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `SMOKY CRISPY-EGG FRIED RICE (300g cold day-old rice, serves 1)

SAUCE: 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1/2 tsp sesame oil, 1/4 tsp sugar, pinch white pepper.
PROTEIN: 100g diced chicken thigh. VEG: 50g carrot diced, 50g peas, 2 spring onions. EGG: 2 beaten, pinch salt. AROMATICS: 3 garlic cloves, 1 tsp ginger, 1 chilli.

1) Wok HIGH, 1 tbsp oil, smoking, 30s. 2) Chicken 2 min till gold; remove. 3) Eggs medium-high 40s till set; remove. 4) Garlic, ginger, chilli 20s till fragrant. 5) Carrot + peas 1 min. 6) Rice in, press flat, leave 90s to crisp, toss, repeat. 7) Sauce around wok edge, toss 1 min. 8) Chicken + egg back, toss 30s; top with spring onions.

VARIATIONS: (1) Kimchi-bacon: 80g bacon, 60g kimchi, 1 tsp gochujang in sauce. (2) Mushroom-miso: 120g shiitake for chicken, 1 tsp miso in sauce.

TIPS: (1) Cold day-old rice only - warm rice clumps. (2) Never crowd the wok; fry in batches. (3) Leave rice untouched on high heat for smoky wok hei.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const f of readdirSync(outDir)) rmSync(join(outDir, f), { recursive: true, force: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
