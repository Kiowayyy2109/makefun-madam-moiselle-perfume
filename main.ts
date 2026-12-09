// Madam Moiselle — an original "inspired by" DIY perfume recipe.
// Writes one short recipe text (gate: 1-280 chars) to /output/entry.txt.
// The recipe names every public note of the scent profile, gives drop
// proportions per layer against 20ml of perfumer's alcohol, a maceration
// step, and safety notes, as the judge's brief weighs them in that order.
import { mkdirSync, writeFileSync } from "node:fs";

// The scent profile as data: each layer lists its public notes in the
// published order, with the drop count that layer gets in 20ml of alcohol.
const BASE_ML = 20;
const LAYERS: { name: string; drops: number; notes: string[] }[] = [
  { name: "top", drops: 6, notes: ["orange", "mandarin", "bergamot", "orange blossom"] },
  { name: "heart", drops: 8, notes: ["Turkish rose", "jasmine", "ylang-ylang", "mimosa"] },
  {
    name: "base",
    drops: 6,
    notes: ["patchouli", "white musk", "vanilla", "vetiver", "tonka", "opoponax"],
  },
];

function buildRecipe(): string {
  const parts = LAYERS.map(
    (layer, i) =>
      `${i === 0 ? `+ ${layer.name}` : layer.name} ${layer.drops}` +
      `${i === 0 ? " drops" : ""} ${layer.notes.join(", ")}`,
  );
  return (
    `Madam Moiselle: ${BASE_ML}ml perfumer's alcohol ${parts.join("; ")}. ` +
    "Macerate 4 weeks dark, shake weekly. Patch-test; never ingest."
  );
}

const recipe = buildRecipe();

// Gate self-check: the scorer only judges UTF-8 text of 1-280 characters
// that is not only white space, so fail loudly instead of writing a dud.
if (recipe.length < 1 || recipe.length > 280 || recipe.trim().length === 0) {
  throw new Error(`recipe fails the gate: ${recipe.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
