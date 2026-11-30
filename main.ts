import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `1kg High-Protein Donuts (makes ~24)

Flour 1000g, instant yeast 12g, sugar 120g, salt 18g, 2 eggs, warm milk 420ml (35-38C, never hot or the yeast dies), soft butter 100g.
Mix flour, yeast, sugar, salt. Add eggs and milk; knead 10 min. Work in butter; knead 5 min more until smooth and stretchy. Rest 10 min so the strong gluten relaxes before rolling.
Proof 60-90 min until doubled. Roll 1.5cm thick, cut 8cm rings, rest 30-40 min until puffy.
Fry at 170-175C, 60-90 sec per side, until golden. Drain on a wire rack.
Toppings: (1) Vanilla glaze: 200g icing sugar, 3 tbsp milk, 1 tsp vanilla. (2) Cinnamon sugar: 100g sugar, 2 tsp cinnamon; toss while warm.
Tips: (1) Keep oil at 170-175C with a thermometer; cooler oil makes greasy donuts. (2) Poke-test before frying: it should spring back slowly, not collapse. (3) Drain on a rack, never paper towels - trapped steam makes them soggy.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote ${recipe.length} chars to ${join(outDir, "entry.txt")}`);
