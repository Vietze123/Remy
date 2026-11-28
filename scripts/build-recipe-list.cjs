const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const docs = path.resolve(__dirname,'../docs');
const context = vm.createContext({});
for (const script of ['recipes.js','catalog.js','expansion.js','world-kitchen.js','meat-kitchen.js','seasonal-kitchen.js','supermarket.js','curated-kitchen.js','hausmannskost.js','planner.js']) {
  vm.runInContext(fs.readFileSync(path.join(docs,script),'utf8'),context,{filename:script});
}
const recipes = vm.runInContext(`RECIPES.map(recipe => ({
  id:recipe.id, title:recipe.title, cuisine:recipe.cuisine, kind:recipe.kind || 'meal',
  time:recipe.totalTime ?? recipe.time, kcal:recipe.nutrients[0], protein:recipe.nutrients[1],
  vegetarian:recipe.vegetarian, vegan:recipe.vegan,
  gluten:Object.keys(recipe.ingredients).every(key => !glutenIngredients.has(key)),
  lactose:Object.keys(recipe.ingredients).every(key => !lactoseIngredients.has(key)),
  flavor:recipe.kind === 'snack' ? snackFlavor(recipe) : '',
  ingredients:Object.keys(recipe.ingredients)
}));`, context);
assert.ok(recipes.length > 0);
assert.equal(new Set(recipes.map(recipe => recipe.id)).size,recipes.length);

const legacyGroups = {
  'Italien': 'pasta frittata chickpea-pasta turkey-pasta lemon-chickpea-pasta remy-snack-tortilla-pizza remy-snack-caprese-bites remy-snack-cheese-toast',
  'Griechenland': 'tomato-feta-rice',
  'Nordafrika / Maghreb': 'pepper-shakshuka',
  'Mexiko / Tex-Mex': 'wrap bean-rice blackbean-quinoa remy-snack-cheese-nachos remy-snack-quesadilla remy-snack-mini-bean-tacos',
  'Indien / Südasien': 'curry lentil-dal',
  'Levante': 'hummus-sticks carrot-tahini hummus-rice-cakes remy-snack-cucumber-hummus-bites',
  'Island': 'skyr-bowl banana-skyr chocolate-skyr',
  'Frankreich': 'spinach-omelette',
  'Nordeuropa': 'cod-potatoes',
  'Vereinigtes Königreich': 'apple-porridge banana-oats remy-snack-apple-cheddar',
  'USA': 'pb-banana-toast blueberry-pancakes remy-snack-sweet-popcorn remy-snack-paprika-popcorn',
  'Ostasien': 'tofu sesame-tray tofu-broccoli-quinoa',
  'Mittelmeerraum': 'bowl tomato-beans broccoli-potato whitebean-potato-soup',
};
const legacy = new Map(Object.entries(legacyGroups).flatMap(([cuisine,ids]) => ids.split(' ').map(id => [id,cuisine])));
const has = (recipe,...keys) => keys.every(key => recipe.ingredients.includes(key));

function legacyCuisine(recipe) {
  if (legacy.has(recipe.id)) return legacy.get(recipe.id);
  if (recipe.id.startsWith('remy-pasta-') || has(recipe,'mozzarella','basil')) return 'Italien';
  if (recipe.id.startsWith('remy-couscous-')) return 'Nordafrika / Maghreb';
  if (has(recipe,'ginger','soy') || has(recipe,'tofu','sesame') || (recipe.id.startsWith('remy-noodles-') && has(recipe,'ginger'))) return 'Ostasien';
  if (has(recipe,'curry','coconut')) return 'Indien / Südasien';
  if (has(recipe,'tortilla','beans','corn') || has(recipe,'blackBeans','corn','avocado')) return 'Mexiko / Tex-Mex';
  if (has(recipe,'tahini','lemon')) return 'Levante';
  if (has(recipe,'feta','lemon') || has(recipe,'feta','tomato')) return 'Mittelmeerraum';
  return 'International';
}

const data = recipes.map(recipe => ({
  title:recipe.title, cuisine:recipe.cuisine || legacyCuisine(recipe), kind:recipe.kind,
  time:recipe.time, kcal:recipe.kcal, protein:recipe.protein, flavor:recipe.flavor, ingredients:recipe.ingredients,
  filters:{
    vegetarian:!!recipe.vegetarian, vegan:!!recipe.vegan, protein:recipe.protein >= 30,
    quick:recipe.time < 30, gluten:recipe.gluten, lactose:recipe.lactose,
  },
})).sort((a,b) => a.title.localeCompare(b.title,'de'));
const ingredientNames = vm.runInContext('Object.fromEntries(Object.entries(INGREDIENTS).map(([key,[name]]) => [key,name]))',context);
assert.ok(data.every(row => row.cuisine && [row.time,row.kcal,row.protein].every(Number.isFinite) &&
  row.ingredients.every(key => Object.hasOwn(ingredientNames,key))));
const template = fs.readFileSync(path.join(__dirname,'recipe-list-template.html'),'utf8');
const numSnacks = data.filter(recipe => recipe.kind === 'snack').length;
const summary = `${data.length} Rezepte · ${data.length - numSnacks} Hauptgerichte · ${numSnacks} Snacks`;
const html = template.replace('<!-- RECIPE_SUMMARY -->',summary)
  .replace('/* RECIPE_DATA */',() => JSON.stringify({recipes:data,ingredientNames}).replaceAll('<','\\u003c'));
assert.ok(!html.includes('/* RECIPE_DATA */'));
for (const [,script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(script);
fs.writeFileSync(path.join(docs,'Remy-Rezeptliste.html'),html);
