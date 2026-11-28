// Dish-specific illustrations and ingredient-aware alternatives for shared photos.
const portraitPhotoIds = [
  'remy-hausmann-1','remy-hausmann-2','remy-hausmann-10','remy-hausmann-11',
  'remy-hausmann-15','remy-hausmann-26','remy-hausmann-21','remy-hausmann-24',
  'remy-hausmann-25','remy-hausmann-29','remy-hausmann-36','remy-hausmann-38',
  'remy-hausmann-54','remy-hausmann-57','remy-hausmann-52',
];
const portraitPhotos = new Map(portraitPhotoIds.map((id,i)=>[id,'remy-dish-'+(i+1)+'.webp']));

function ingredientPhoto(recipe) {
  const family=recipe.asset?.match(/^remy-family-(.+)\.webp$/)?.[1];
  if (!family || !recipe.sharedPhoto) return null;
  const has=(...ids)=>ids.some(id=>Object.hasOwn(recipe.ingredients,id));
  const onlyPlants=recipe.vegetarian && !has('egg','feta','mozzarella','cheddar','gouda');
  const beef=has('beefStrips','groundBeef','beefSteak');
  const veg=has('potato','carrot','broccoli','paprika','pumpkin','zucchini','sweetpotato');
  if(family==='oven' && veg) {
    if(has('chicken')) return 1;
    if(has('salmon')) return 2;
    if(onlyPlants && has('chickpeas')) return 3;
    if(has('porkTenderloin')) return 4;
  }
  if(family==='wrap' && has('tortilla')) {
    if(has('chicken')) return 5;
    if(onlyPlants && has('blackBeans')) return 6;
  }
  if(family==='noodles' && has('noodles')) {
    if(onlyPlants && has('tofu','smokedTofu')) return 7;
    if(beef && has('paprika')) return 8;
  }
  if(family==='soup' && !has('noodles')) {
    if(onlyPlants && has('passata','tomato','choppedTomatoes') && has('whiteBeans')) return 9;
    if(recipe.steps.some(step=>/pürier/i.test(step)) && has('pumpkin') && has('carrot')) return 10;
    if(has('chicken') && veg) return 11;
  }
  if(family==='stew' && /^((?:scharfer |cremiger )?eintopf|.*linseneintopf)/i.test(recipe.title) && onlyPlants && has('lentil','lentilsGreen','lentilsBeluga') && has('carrot')) return 12;
  if(family==='pasta' && recipe.vegetarian && !/überbacken|auflauf/i.test(recipe.title)) {
    if(has('whitePasta','pasta') && has('passata','tomato','choppedTomatoes') && has('basil') && has('parmesan','mozzarella','gouda','feta','cheddar')) return 13;
    if(has('pasta') && has('mushrooms')) return 14;
  }
  if((family==='pan'||family==='potato') && /pfanne|bratkartoffeln/i.test(recipe.title) && onlyPlants && has('potato') && has('zucchini','paprika','broccoli')) return 15;
  if(family==='rice' && has('chicken') && veg) return 16;
  if(family==='couscous' && has('couscous')) {
    if(onlyPlants && has('chickpeas') && has('paprika','bellPeppers')) return 17;
    if(has('chicken') && has('carrot')) return 18;
  }
  if(family==='quinoa' && has('quinoa') && onlyPlants) {
    if(has('broccoli') && has('tofu')) return 19;
    if(has('tomato') && has('whiteBeans')) return 20;
  }
  if(family==='omelette' && recipe.vegetarian && has('egg')) {
    if(/frittata/i.test(recipe.title) && has('paprika','bellPeppers')) return 23;
    if(/omelett/i.test(recipe.title) && has('spinach','spinachFrozen')) return 21;
    if(/omelett/i.test(recipe.title) && has('mushrooms')) return 22;
  }
  if(family==='pan' && /pfanne/i.test(recipe.title) && onlyPlants && has('blackBeans') && has('paprika')) return 24;
  return null;
}

function snackPhoto(recipe) {
  if(recipe.kind!=='snack' || !recipe.sharedPhoto) return null;
  const has=(id)=>Object.hasOwn(recipe.ingredients,id);
  const name=recipe.title.toLowerCase();
  if(/porridge|haferbrei/.test(name)) {
    if(has('strawberry')) return 25;
    if(has('blueberries')) return 26;
  }
  if(/toast/.test(name) && has('banana') && has('peanut')) return 27;
  if(/shake|smoothie/.test(name) && has('banana') && has('cocoa')) return 28;
  if(/joghurtglas|schichtdessert/.test(name)) {
    if(has('strawberry')) return 29;
    if(has('blueberries')) return 30;
  }
  if(/crumble/.test(name) && has('apple')) return 31;
  if(/pfannkuchen/.test(name) && !/dünner/.test(name) && (has('strawberry') || has('blueberries'))) return 32;
  return null;
}

for(const recipe of RECIPES) {
  const specific=portraitPhotos.get(recipe.id);
  const alternate=specific?null:ingredientPhoto(recipe) ?? snackPhoto(recipe);
  if(!specific && !alternate) continue;
  recipe.photoFamily=recipe.asset?.match(/^remy-family-(.+)\.webp$/)?.[1];
  recipe.asset=specific ?? 'remy-variation-'+alternate+'.webp';
  recipe.sharedPhoto=!specific;
}
