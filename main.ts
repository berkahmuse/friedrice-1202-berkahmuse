// The Seriously Upgraded Fried Rice Recipe — complete, under 1000 chars.
// Upgrade idea: white miso + kecap manis for deep savoury-sweet body,
// chili crisp at the end for heat and crunch, sauce sizzled at the
// wok edge for smoke. Exact amounts, heat, times, 2 variations, 3 tips.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Miso-Chili Crisp Fried Rice (serves 2)
3 cups cold cooked rice, grains loosened.
Sauce: 1 tbsp white miso, 1 tbsp kecap manis, 2 tsp soy, 1 tsp fish sauce, 1 tsp lime, 1/2 tsp sugar + 1 tbsp water.
Protein/veg/egg: 150g shrimp, 2 beaten eggs, 3/4 cup peas, 4 spring onions (whites/greens apart).
Aromatics: 2 tbsp oil, 3 garlic + 2 shallots minced, 1 tsp ginger, 1-2 bird chilies, 1 tbsp chili crisp.
1. Wok high till smoking: sear shrimp 45s/side, remove. 2. Medium-high: scramble eggs 30s, remove soft. 3. High: oil + aromatics (not chili crisp) + onion whites, 30s. 4. Rice in, spread flat, leave 45s, toss 2 min. 5. Sauce around hot wok edge; toss 60s. Return shrimp/egg, add peas + chili crisp, toss 30s, top with greens.
Variations: chicken thigh or crispy tofu for shrimp; gochujang 1 tbsp + honey 1 tsp for miso/kecap.
Tips: 1 cold dry day-old rice = separate grains; 2 wide uncrowded wok, high heat — steam is the enemy; 3 sauce last, at the edge, for smoke, never soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`entry.txt: ${recipe.length} chars`);
