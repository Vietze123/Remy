// Estimated energy, protein, carbohydrates, fat, saturates, sugar, fibre and salt
// per 100 g (or 100 ml). Produce weights are edible weights; grains are dry.
const expansionNutrition = {
  quinoa:[368,14,57,6,0.7,1.5,7,0], chickpeas:[127,7,16,2.4,0.3,0.5,6,0.4],
  avocado:[160,2,1.8,15,2.1,0.7,6.7,0], cucumber:[15,0.7,2,0.1,0,1.7,0.7,0],
  tomato:[18,0.9,2.6,0.2,0,2.6,1.2,0], spinach:[23,2.9,1.4,0.4,0.1,0.4,2.2,0.2],
  feta:[265,14,1.5,22,15,1.5,0,2.6], oil:[828,0,0,92,13,0,0,0],
  lemon:[24,0.4,2.5,0.2,0,2.5,0.3,0], salt:[0,0,0,0,0,0,0,100],
  pepper:[251,10,39,3.3,1.4,0.6,25,0.1], pasta:[350,13,65,2.5,0.5,3,8,0.02],
  garlic:[149,6.4,28,0.5,0.1,1,2.1,0.04], passata:[29,1.5,4.5,0.2,0,4,1.5,0.15],
  basil:[23,3.2,1.1,0.6,0.04,0.3,1.6,0.01], salmon:[208,20,0,13,3.1,0,0,0.15],
  potato:[77,2,15,0.1,0,0.8,2.2,0.02], broccoli:[34,2.8,4,0.4,0.1,1.7,2.6,0.08],
  chicken:[120,23,0,2.6,0.6,0,0,0.15], rice:[360,7.5,75,2.8,0.6,0.8,3.5,0.02],
  paprika:[31,1,4.7,0.3,0,4.2,2.1,0.01], yogurt:[64,3.8,4.8,3.3,2.1,4.8,0,0.12],
  yogurtLF:[64,3.8,4.8,3.3,2.1,4.8,0,0.12], curry:[325,14,26,14,2.2,3,33,0.15],
  lentil:[344,25,52,1.6,0.3,2,11,0.03], coconut:[180,1.7,2.5,18,16,2,0.5,0.06],
  onion:[40,1.1,7.6,0.1,0,4.2,1.7,0.01], ginger:[80,1.8,16,0.8,0.2,1.7,2,0.03],
  carrot:[41,0.9,6.8,0.2,0,4.7,2.8,0.17], tortilla:[310,9,49,8,2,3,6,1.4],
  beans:[110,7.5,13,0.6,0.1,0.7,6.5,0.45], corn:[86,3.2,15,1.3,0.2,4,2.7,0.27],
  tofu:[145,15,1.5,8.5,1.3,0.5,1.3,0.05], soy:[55,8,4,0,0,0.6,0,14],
  sesame:[573,18,12,50,7,0.3,12,0.03], noodles:[360,6,80,0.6,0.2,0.2,1.6,0.05],
  sweetpotato:[86,1.6,17,0.1,0,4.2,3,0.14], egg:[143,12.6,0.7,9.5,3.1,0.4,0,0.35],
  skyrLF:[63,11,4,0.2,0.1,4,0,0.1], oatsGF:[370,13,60,7,1.2,1.1,10,0.02],
  blueberries:[57,0.7,12,0.3,0,10,2.4,0], apple:[52,0.3,11.4,0.2,0,10,2.4,0],
  banana:[89,1.1,20,0.3,0.1,12,2.6,0], walnuts:[654,15,7,65,6,2.6,6.7,0.01],
  peanut:[598,25,12,50,8,5,8,0.1], hummus:[190,7,12,12,1.7,1,6,0.9],
  bread:[235,9,39,3.3,0.6,3.5,7,1.2], cottage:[98,12,3,4,2.5,3,0,0.85],
  whiteBeans:[112,7.6,14,0.6,0.1,0.5,6.3,0.4], blackBeans:[117,8,15,0.6,0.1,0.4,7,0.4],
  tahini:[595,17,12,54,8,0.5,9.3,0.1], cod:[82,18,0,0.7,0.1,0,0,0.14],
  greenBeans:[31,1.8,4.3,0.2,0.1,3.3,2.7,0.02], turkey:[152,20,0,8,2.4,0,0,0.18],
  mushrooms:[22,3.1,2,0.3,0.1,2,1,0.01], cinnamon:[247,4,27,1.2,0.3,2.2,53,0.03],
  riceCake:[387,8,81,2.8,0.6,0.7,3.4,0.2], strawberry:[32,0.7,5.7,0.3,0,4.9,2,0],
  radish:[16,0.7,1.8,0.1,0,1.8,1.6,0.1], cocoa:[300,22,14,12,7,1,32,0.1],
};

const expansionIngredients = {
  zucchini:['Zucchini','g','Obst & Gemüse',[17,1.2,2.1,0.3,0.1,2,1,0.02]],
  peas:['Erbsen (TK)','g','Tiefkühl',[76,5.5,9,0.5,0.1,4,5,0.04]],
  couscous:['Couscous (Weizen)','g','Vorrat',[370,12.8,72,1.3,0.3,2,5,0.03]],
  tuna:['Thunfisch im eigenen Saft (abgetropft)','g','Vorrat',[116,26,0,1,0.3,0,0,0.8]],
  mozzarella:['Mozzarella','g','Kühlregal',[247,19,1.5,18,11,1.5,0,0.55]],
  cheddar:['Cheddar','g','Kühlregal',[403,25,1.3,33,21,0.5,0,1.8]],
  chips:['Mais-Tortillachips','g','Vorrat',[492,6.8,61,24,3,1,5,1.2]],
  darkChoc:['Milchfrei gekennzeichnete Zartbitterschokolade','g','Vorrat',[580,8,43,42,24,34,10,0.03]],
  sugar:['Zucker','g','Vorrat',[400,0,100,0,0,100,0,0]],
  dates:['Datteln, entsteint','g','Vorrat',[280,2.5,66,0.4,0.1,63,8,0.03]],
  popcorn:['Popcornmais','g','Vorrat',[370,10,65,4.7,0.7,0.9,14,0.03]],
  flour:['Weizenmehl','g','Vorrat',[348,10,71,1,0.2,1,3,0.01]],
  bakingPowder:['Backpulver','g','Vorrat',[120,0,30,0,0,0,0,36]],
  biscuits:['Butterkekse','g','Vorrat',[440,7,71,14,8,24,3,0.8]],
  sweetPaprika:['Paprikapulver, edelsüß','g','Gewürze',[282,14,19,13,2,10,35,0.2]],
};
for (const [id,[name,unit,department,profile]] of Object.entries(expansionIngredients)) {
  INGREDIENTS[id] = [name,unit,department];
  expansionNutrition[id] = profile;
}

const unitWeights = {avocado:150, lemon:35, tortilla:60, garlic:4, egg:50, riceCake:8};

function estimateExpansionNutrition(ingredients) {
  const totals = Array(8).fill(0);
  for (const [key,quantity] of Object.entries(ingredients)) {
    const profile = expansionNutrition[key];
    if (!profile) throw new Error(`Missing nutrient estimate: ${key}`);
    const weight = quantity * (unitWeights[key] ?? 1) / 100;
    profile.forEach((amount,i) => { totals[i] += amount * weight; });
  }
  return totals.map((value,i) => Number(value.toFixed(i === 0 ? 0 : 1)));
}

function addExpansionRecipe({id,title,time,kind,steps,asset,sharedPhoto=false,cuisine,flavor}) {
  const ingredients = {};
  for (const [,quantities] of steps) {
    for (const [key,amount] of Object.entries(quantities)) ingredients[key] = (ingredients[key] || 0) + amount;
  }
  COOK_GROUPS[id] = steps.map(([,quantities,prepared=[]]) => [
    ...Object.entries(quantities).map(([key,amount]) => [key,amount/ingredients[key]]),
    ...prepared.map(value => typeof value === 'string' ? [value] : value),
  ]);
  const keys = Object.keys(ingredients);
  const vegetarian = !keys.some(key => INGREDIENTS[key][2] === 'Fisch & Fleisch' || key === 'tuna');
  const vegan = vegetarian && !keys.some(key => ['egg','feta','mozzarella','cheddar','yogurt','yogurtLF','skyrLF','cottage','biscuits','honey'].includes(key));
  RECIPES.push({id,title,time,totalTime:time,kind,vegetarian,vegan,nutrients:estimateExpansionNutrition(ingredients),ingredients,
    description:'',steps:steps.map(([instruction]) => instruction),asset,sharedPhoto,cuisine,flavor});
}

const stepNames = {
  chickpeas:'Kichererbsen', beans:'Kidneybohnen', whiteBeans:'weiße Bohnen', blackBeans:'schwarze Bohnen',
  corn:'Mais', peas:'TK-Erbsen', pumpkin:'Hokkaidokürbis', olives:'schwarze Oliven',
  bellPeppers:'geröstete Paprika', tuna:'Thunfisch', dates:'Datteln',
  pepper:'schwarzer Pfeffer', sweetPaprika:'edelsüßes Paprikapulver', cumin:'gemahlener Kreuzkümmel',
  thyme:'getrockneter Thymian', miso:'Reis-Miso', gochujang:'Gochujang',
  passata:'passierte Tomaten', pasta:'Vollkornnudeln', couscous:'Couscous',
};
const stepName = id => stepNames[id] ?? INGREDIENTS[id][0];
const firstUpper = value => value.charAt(0).toUpperCase()+value.slice(1);
const stepList = items => items.length<2 ? items[0]??'' : items.slice(0,-1).join(', ')+' und '+items.at(-1);
const ingredientNames = quantities => stepList(Object.keys(quantities).map(stepName));
const removeIngredients = (quantities, removed) => Object.fromEntries(Object.entries(quantities).filter(([id]) => !removed.includes(id)));
const keyOf = (quantities, choices) => Object.keys(quantities).find(key => choices.includes(key));
const spiceNames = ['garlic','ginger','curry','sweetPaprika','pepper','salt'];
const finishNames = ['lemon','basil','feta','mozzarella','cheddar','yogurt','yogurtLF','cottage','avocado','tahini','sesame','soy','tuna'];
const freshProtein = ['chicken','turkey','salmon','cod'];
const meatCuts = Object.create(null);
const cannedSides=['chickpeas','beans','whiteBeans','blackBeans','corn'];

function prepVegetables(ingredients,{precookLentils=false}={}) {
  const vegetables=Object.keys(ingredients).filter(id=>INGREDIENTS[id][2]==='Obst & Gemüse');
  const canned=Object.keys(ingredients).filter(id=>cannedSides.includes(id));
  const parts=[];
  if(vegetables.length) parts.push(firstUpper(stepList(vegetables.map(stepName)))+' putzen und klein schneiden.');
  if(canned.length) parts.push(firstUpper(stepList(canned.map(stepName)))+' abtropfen lassen.');
  if(ingredients.tofu) parts.push('Den Tofu würfeln.');
  if(ingredients.peas) parts.push('Die TK-Erbsen nach Packungsangabe garen.');
  if(ingredients.lentil) parts.push(precookLentils?'Die roten Linsen abspülen und nach Packungsangabe garen.':'Die roten Linsen abspülen.');
  return parts.join(' ');
}

function seasoningPrep(ingredients) {
  return [ingredients.garlic?'Knoblauch fein hacken.':'',ingredients.ginger?'Ingwer fein reiben.':''].filter(Boolean).join(' ');
}

function finishDirections(ingredients) {
  const parts=[];
  const citrus=Object.keys(ingredients).filter(id=>id==='lemon'||id==='lime');
  const rest=removeIngredients(ingredients,citrus);
  if(citrus.length) parts.push(firstUpper(stepList(citrus.map(stepName)))+' auspressen und den Saft dazugeben.');
  if(rest.avocado) {parts.push('Avocado in Stücke schneiden und dazugeben.');delete rest.avocado;}
  if(rest.tuna) {parts.push('Thunfisch abtropfen lassen und unterheben.');delete rest.tuna;}
  if(rest.feta) {parts.push('Feta darüberbröseln.');delete rest.feta;}
  if(rest.mozzarella) {parts.push('Mozzarella in Stücke zupfen und dazugeben.');delete rest.mozzarella;}
  if(Object.keys(rest).length) parts.push(firstUpper(ingredientNames(rest))+' dazugeben.');
  return parts.join(' ');
}

function freshProteinStep(quantities) {
  const key = keyOf(quantities,freshProtein);
  if (!key) return null;
  if (Object.hasOwn(meatCuts,key)) {
    const cut = meatCuts[key];
    const method = cut.ground
      ? 'Das Hackfleisch in heißem Olivenöl krümelig braten. Größere Stücke mit dem Pfannenwender zerteilen.'
      : 'Das Fleisch auf einem separaten Brett in dünne Streifen schneiden und portionsweise in heißem Olivenöl anbraten.';
    return [method+' Das Fleisch vollständig durchgaren. Es soll an allen Stellen mindestens 2 Minuten lang 70 °C erreichen. Hände, Brett und Geräte nach dem Kontakt mit rohem Fleisch reinigen. Das gegarte Fleisch auf einem sauberen Teller beiseitestellen.', {[key]:quantities[key],oil:5}];
  }
  const poultry = key==='chicken'||key==='turkey';
  const prep = poultry ? 'Rohes Geflügel separat vorbereiten. Hände und Arbeitsflächen danach reinigen.' : 'Das Fischfilet trocken tupfen.';
  const temperature = poultry ? 75 : 63;
  return [`${prep} ${firstUpper(stepName(key))} in einer Pfanne mit Olivenöl braten, bis die Kerntemperatur ${temperature} °C erreicht. Auf einem sauberen Teller beiseitestellen.`, {[key]:quantities[key],oil:5}];
}

function cookingSteps(family, mix) {
  const grainKey = {pasta:'pasta',rice:'rice',quinoa:'quinoa',noodles:'noodles',couscous:'couscous'}[family];
  const proteinKey = keyOf(mix,freshProtein);
  const proteinStep = freshProteinStep(mix);
  const extra = Object.fromEntries(Object.entries(mix).filter(([id]) => finishNames.includes(id)));
  const heat = removeIngredients(mix,[...finishNames,...freshProtein,...spiceNames]);
  const spices = Object.fromEntries(Object.entries(mix).filter(([id]) => spiceNames.includes(id)));
  const seasoning = {...spices,oil:8,salt:.55};
  const addProtein=proteinKey ? (['salmon','cod'].includes(proteinKey)?'Das gebratene Fischfilet':'Das gegarte Fleisch') : '';
  const preparedProtein=addProtein ? [addProtein.slice(4)] : [];
  const afterCook=finishDirections(extra);
  const statements=(...parts)=>parts.filter(Boolean).join(' ');
  const vegetables=prepVegetables(heat,{precookLentils:!['soup','stew'].includes(family)});
  const spicePrep=seasoningPrep(spices);
  const season=`Mit Salz würzen.${Object.keys(spices).some(id=>id!=='salt')?' Die übrigen Gewürze einrühren.':''}`;
  const fry=Object.keys(heat).length?`Olivenöl in einer Pfanne erhitzen. ${firstUpper(ingredientNames(heat))} hineingeben.`:'';
  const beanCook=heat.greenBeans?'Grüne Bohnen vor dem Weiterverarbeiten vollständig kochen.':'';
  const steps = [];
  if (grainKey) {
    steps.push([`${firstUpper(stepName(grainKey))} nach Packungsangabe garen.`, {[grainKey]:80}]);
    if (proteinStep) steps.push(proteinStep);
    steps.push([statements(vegetables,beanCook,spicePrep,fry,'Bei mittlerer Hitze 8–10 Minuten garen.',season), {...heat,...seasoning}]);
    steps.push([statements('Die gegarte Basis unter die Pfannenmischung heben.',addProtein && addProtein+' wieder dazugeben und kurz erwärmen.',afterCook,'Abschmecken und servieren.'), extra, ['Gegarte Basis','Pfannenmischung',...preparedProtein]]);
    return steps;
  }
  if (family === 'salad' || family === 'wrap') {
    const cook = Object.fromEntries(Object.entries(heat).filter(([id]) => ['tofu','peas','zucchini','mushrooms','broccoli','egg','pumpkin'].includes(id)));
    const raw = removeIngredients(heat,Object.keys(cook));
    if (proteinStep) steps.push(proteinStep);
    if (Object.keys(cook).length) {
      const other = removeIngredients(cook,['egg']);
      const instruction=statements(cook.egg?'Die Eier etwa 10 Minuten hart kochen und schälen.':'',
        prepVegetables(other,{precookLentils:true}),
        Object.keys(removeIngredients(other,['peas','lentil','greenBeans'])).length?'Die übrigen vorbereiteten Zutaten bei mittlerer Hitze 8–12 Minuten garen und etwas abkühlen lassen.':'',
        !cook.egg?'Die gegarten Zutaten in etwas Olivenöl schwenken.':'');
      steps.push([instruction,cook.egg?cook:{...cook,oil:4}]);
    }
    const rawPrep=statements(prepVegetables(raw,{precookLentils:true}),raw.greenBeans?beanCook:'');
    const wraps=family==='wrap';
    steps.push([statements(rawPrep,wraps?'Die Tortillas kurz in einer trockenen Pfanne erwärmen.':'')||'Die übrigen Zutaten für den Salat bereitstellen.',wraps?{...raw,tortilla:2}:raw]);
    steps.push([statements(spicePrep,wraps?'Die Tortillas mit den vorbereiteten Zutaten belegen.':'Die vorbereiteten Zutaten in einer Schüssel mischen.',
      addProtein&&addProtein+' dazugeben.',afterCook,'Mit Olivenöl und Salz abschmecken.',
      Object.keys(spices).some(id=>id!=='salt')?'Die übrigen Gewürze dazugeben.':'',wraps?'Die Seiten der Tortillas einschlagen und aufrollen.':'Den Salat servieren.'),
      {...extra,...seasoning},['Vorbereitete Zutaten',...preparedProtein]]);
    return steps;
  }
  if (family === 'soup' || family === 'stew') {
    steps.push([vegetables || 'Die Zutaten für den Topf bereitstellen.',heat]);
    if (proteinStep) steps.push(proteinStep);
    const water=family==='soup'?350:180;
    steps.push([statements(spicePrep,`Die vorbereiteten Zutaten 3 Minuten in Olivenöl anschwitzen. Dann ${water} ml Wasser pro Person angießen.`,
      '20–25 Minuten köcheln lassen, bis die Zutaten weich sind.',heat.greenBeans?'Grüne Bohnen müssen dabei mindestens 10 Minuten kochen.':'',season),seasoning,
      ['Vorbereitete Zutaten',['Wasser',water,'ml']]]);
    steps.push([statements(addProtein&&addProtein+' im Topf kurz erwärmen.',afterCook,'Abschmecken und servieren.'),extra,['Gegarte Zutaten',...preparedProtein]]);
    return steps;
  }
  if (family === 'omelette') {
    if (proteinStep) steps.push(proteinStep);
    steps.push([statements(vegetables,beanCook,spicePrep,fry,'Bei mittlerer Hitze 6–8 Minuten anbraten.',season),{...heat,...seasoning}]);
    steps.push([statements('Die Eier verquirlen und über das Gemüse gießen. Bei kleiner Hitze zugedeckt garen, bis das Ei vollständig gestockt ist.',
      addProtein&&addProtein+' darauf verteilen.',afterCook,'Servieren.'),{egg:3,...extra},['Gebratenes Gemüse',...preparedProtein]]);
    return steps;
  }
  if (family === 'oven') {
    steps.push([statements('Den Ofen auf 210 °C Ober-/Unterhitze vorheizen.',vegetables,beanCook,spicePrep,
      'Die vorbereiteten Zutaten mit Olivenöl und Salz mischen.',
      Object.keys(spices).some(id=>id!=='salt')?'Mit den übrigen Gewürzen abschmecken.':'',
      'Auf einem Blech verteilen und 25–30 Minuten rösten. Zwischendurch einmal wenden.'),{...heat,...seasoning}]);
    if(proteinStep) steps.push(proteinStep);
    steps.push([statements('Das Ofengemüse anrichten.',addProtein&&addProtein+' dazu servieren.',afterCook),extra,['Geröstetes Gemüse',...preparedProtein]]);
    return steps;
  }
  if(family==='potato') steps.push(['Die Kartoffeln in kleine Würfel schneiden. In Wasser etwa 10 Minuten vorgaren und abgießen.', {potato:270}]);
  if(proteinStep) steps.push(proteinStep);
  steps.push([statements(vegetables,beanCook,spicePrep,fry,family==='potato'
    ?'Die vorgegarten Kartoffeln dazugeben und rund 10 Minuten braten.'
    :'Etwa 10 Minuten garen und dabei umrühren.',season),{...heat,...seasoning},family==='potato'?['Vorgegarte Kartoffeln']:[]]);
  steps.push([statements(addProtein&&addProtein+' in der Pfanne kurz erwärmen.',afterCook,'Abschmecken und servieren.'),extra,['Pfannenmischung',...preparedProtein]]);
  return steps;
}

// Each group uses a different cooking method. Combinations have individually
// specified quantities and produce their own ingredients and nutrition totals.
const mealFamilies = [
  ['pasta','Vollkornpasta mit',25,[
    ['aubergine-style','Zucchini, Tomaten und Mozzarella',{zucchini:160,passata:150,mozzarella:70,garlic:1}],
    ['garden','Erbsen und Champignons',{peas:140,mushrooms:180,onion:45,lemon:.2}],
    ['tuna','Thunfisch und Paprika',{tuna:110,paprika:150,passata:140,basil:5}],
    ['chicken','Hähnchen und Brokkoli',{chicken:150,broccoli:180,garlic:1,lemon:.3}],
    ['tomato-bean','weißen Bohnen und Kirschtomaten',{whiteBeans:130,tomato:190,garlic:1,basil:6}],
    ['salmon','Lachs und Spinatsauce',{salmon:120,spinach:130,yogurtLF:90,lemon:.25}],
    ['pepper-feta','Paprika und Feta',{paprika:175,passata:150,feta:65,garlic:1}],
    ['mushroom-lentil','Pilzen und Kidneybohnen',{mushrooms:180,beans:140,passata:155,pepper:.25}],
    ['turkey-peas','Putenhack und Erbsen',{turkey:145,peas:125,passata:135,onion:45}],
  ]],
  ['rice','Reispfanne mit',35,[
    ['sweet-curry','Süßkartoffel und Kokoscurry',{sweetpotato:130,chickpeas:120,coconut:70,curry:3}],
    ['edamame-style','Erbsen, Tofu und Sesam',{peas:115,tofu:150,carrot:90,sesame:9,ginger:5}],
    ['broccoli-tuna','Brokkoli und Thunfisch',{broccoli:180,tuna:120,lemon:.25,garlic:1}],
    ['corn-turkey','Mais und Putenhack',{corn:90,turkey:145,paprika:125,sweetPaprika:2}],
    ['tomato-white','Tomaten und weißen Bohnen',{tomato:175,whiteBeans:140,onion:50,basil:7}],
    ['mushroom-chicken','Hähnchen und Champignons',{chicken:145,mushrooms:170,spinach:65,garlic:1}],
    ['salmon-peas','Lachs, Erbsen und Zitrone',{salmon:135,peas:150,lemon:.35,pepper:.2}],
    ['tofu-ginger','Ingwertofu und Zucchini',{tofu:165,zucchini:165,ginger:9,soy:8}],
    ['beans-feta','schwarzen Bohnen und Feta',{blackBeans:145,paprika:125,feta:55,lemon:.15}],
  ]],
  ['quinoa','Quinoa-Bowl mit',25,[
    ['pea-carrot','Erbsen, Karotten und Tahin',{peas:130,carrot:120,tahini:20,lemon:.25}],
    ['salmon-zucchini','Lachs und Zitronenzucchini',{salmon:140,zucchini:200,lemon:.3,basil:5}],
    ['tuna-corn','Thunfisch, Mais und Tomaten',{tuna:115,corn:75,tomato:135,lemon:.25}],
    ['broccoli-feta','Brokkoli und Feta',{broccoli:200,feta:75,garlic:1,lemon:.15}],
    ['chicken-peppers','Hähnchen und Paprikagemüse',{chicken:155,paprika:170,onion:50,sweetPaprika:2}],
    ['bean-tahini','weißen Bohnen und Sesamdressing',{whiteBeans:155,zucchini:150,tahini:15,lemon:.3}],
    ['chickpea-mushroom','Kichererbsen und Pilzen',{chickpeas:145,mushrooms:165,spinach:65,garlic:1}],
    ['turkey-carrot','Putenhack und Möhren',{turkey:145,carrot:140,peas:100,ginger:5}],
    ['curry-tofu','Currytofu und Spinat',{tofu:170,spinach:100,paprika:110,curry:2}],
  ]],
  ['potato','Kartoffelpfanne mit',30,[
    ['broccoli-tofu','Brokkoli und Sesamtofu',{broccoli:180,tofu:160,sesame:7,garlic:1}],
    ['mushroom-feta','Pilzen und Feta',{mushrooms:180,feta:65,onion:50,pepper:.2}],
    ['spinach-tuna','Spinat und Thunfisch',{spinach:110,tuna:130,lemon:.25,garlic:1}],
    ['pea-chicken','Hähnchen und Erbsen',{chicken:155,peas:135,onion:55,sweetPaprika:2}],
    ['blackbean-corn','Mais und schwarzen Bohnen',{blackBeans:150,corn:95,paprika:130,curry:2}],
    ['tomato-mozz','Tomaten, Basilikum und Mozzarella',{tomato:190,mozzarella:75,basil:7,pepper:.2}],
    ['white-zucchini','Zucchini und weißen Bohnen',{zucchini:175,whiteBeans:155,lemon:.25}],
    ['cod-paprika','Kabeljau und Paprika',{cod:170,paprika:170,lemon:.25,sweetPaprika:2}],
    ['turkey-carrot','Putenhack und Karotten',{turkey:150,carrot:140,onion:55,garlic:1}],
  ]],
  ['soup','Suppe mit',35,[
    ['carrot-ginger','Karotten, roten Linsen und Ingwer',{carrot:210,lentil:75,onion:55,ginger:9}],
    ['tomato-beans','Tomaten, weißen Bohnen und Basilikum',{passata:200,whiteBeans:210,carrot:100,basil:7}],
    ['pea-potato','Erbsen und Kartoffeln',{peas:220,potato:180,onion:50,lemon:.2}],
    ['sweet-coconut','Süßkartoffel, Kichererbsen und Kokos',{sweetpotato:220,chickpeas:160,coconut:65,curry:3}],
    ['green-chicken','Hähnchen und grünen Bohnen',{chicken:150,greenBeans:160,potato:180,carrot:95}],
    ['broccoli-tofu','Brokkoli und Tofu',{broccoli:220,tofu:160,potato:140,garlic:1}],
    ['zucchini-lentil','Zucchini, Spinat und roten Linsen',{zucchini:180,spinach:90,lentil:80,onion:50}],
    ['corn-beans','Mais, Paprika und Kidneybohnen',{corn:110,paprika:160,beans:185,passata:100}],
    ['mushroom-beans','Pilzen, Karotten und weißen Bohnen',{mushrooms:170,carrot:120,whiteBeans:200,pepper:.2}],
  ]],
  ['stew','Eintopf mit',35,[
    ['black-corn','schwarzen Bohnen, Mais und Tomate',{blackBeans:190,corn:100,passata:170,curry:2}],
    ['pepper-lentil','Paprika und Kokoslinsen',{paprika:160,lentil:85,coconut:75,passata:120,curry:3}],
    ['turkey-white','Putenhack und weißen Bohnen',{turkey:145,whiteBeans:160,passata:150,onion:50}],
    ['cauli-style','Brokkoli und Kichererbsen',{broccoli:200,chickpeas:190,carrot:100,tahini:14}],
    ['sweet-peas','Süßkartoffeln, Erbsen und Kokos',{sweetpotato:220,peas:155,coconut:70,ginger:7}],
    ['chicken-bean','Hähnchen und Kidneybohnen',{chicken:145,beans:160,passata:185,sweetPaprika:2}],
    ['zucchini-white','Zucchini, Kartoffeln und weißen Bohnen',{zucchini:145,potato:165,whiteBeans:190,garlic:1}],
    ['mushroom-red','Champignons und roten Linsen',{mushrooms:165,lentil:80,carrot:120,passata:110}],
    ['cod-tomato','Kabeljau, Paprika und Tomate',{cod:165,paprika:145,passata:200,potato:160,basil:5}],
  ]],
  ['oven','Ofengemüse mit',40,[
    ['chicken-broccoli','Hähnchen, Kartoffeln und Brokkoli',{chicken:160,potato:220,broccoli:155,lemon:.25}],
    ['feta-paprika','Feta, Zucchini und Paprika',{feta:85,zucchini:175,paprika:145,potato:180}],
    ['tofu-carrots','Tofu, Karotten und Süßkartoffeln',{tofu:175,carrot:150,sweetpotato:210,sweetPaprika:2}],
    ['salmon-potato','Lachs, Kartoffeln und Zucchini',{salmon:150,potato:210,zucchini:170,lemon:.3}],
    ['tahini-bean','Kichererbsen, Brokkoli und Tahin',{chickpeas:180,broccoli:200,sweetpotato:140,tahini:18}],
    ['mozz-mushroom','Mozzarella, Champignons und Kartoffeln',{mozzarella:90,mushrooms:165,potato:225,garlic:1}],
    ['cod-carrot','Kabeljau, Möhren und Süßkartoffeln',{cod:170,carrot:150,sweetpotato:210,lemon:.25}],
    ['black-paprika','schwarzen Bohnen und roter Paprika',{blackBeans:180,paprika:175,potato:185,sweetPaprika:2}],
    ['turkey-zucchini','Putenhack, Zucchini und Kartoffeln',{turkey:155,zucchini:175,potato:220,garlic:1}],
  ]],
  ['wrap','Vollkornwrap mit',20,[
    ['chicken-avocado','Hähnchen, Tomate und Avocado',{chicken:125,tomato:100,avocado:.35,lemon:.15}],
    ['hummus-carrot','Hummus, Karotte und Gurke',{hummus:95,carrot:90,cucumber:110}],
    ['tuna-corn','Thunfisch, Mais und Gurke',{tuna:125,corn:75,cucumber:100,yogurtLF:45}],
    ['bean-feta','Kidneybohnen, Paprika und Feta',{beans:130,paprika:95,feta:55}],
    ['tofu-spinach','Tofu, Spinat und Sesam',{tofu:145,spinach:50,carrot:85,sesame:7}],
    ['egg-avocado','gekochtem Ei, Avocado und Radieschen',{egg:2,avocado:.4,radish:90}],
    ['white-mozz','weißen Bohnen und Mozzarella',{whiteBeans:125,mozzarella:70,tomato:110,basil:6}],
    ['salmon-gurken','Lachs, Gurke und Zitronenjoghurt',{salmon:120,cucumber:110,yogurtLF:60,lemon:.25}],
    ['black-corn','schwarzen Bohnen, Mais und Paprika',{blackBeans:140,corn:70,paprika:100,lemon:.25}],
  ]],
  ['salad','Salat mit',20,[
    ['chickpea-cucumber','Kichererbsen, Gurke und Feta',{chickpeas:210,cucumber:140,feta:65,lemon:.25}],
    ['tuna-tomato','Thunfisch, Tomaten und weißen Bohnen',{tuna:130,tomato:150,whiteBeans:150,basil:6}],
    ['black-avocado','schwarzen Bohnen und Avocado',{blackBeans:200,avocado:.5,paprika:140,lemon:.35}],
    ['egg-radish','Ei, Radieschen und weißen Bohnen',{egg:2,radish:125,whiteBeans:160,cucumber:85}],
    ['tofu-carrot','gebratenem Tofu, Möhren und Gurke',{tofu:170,carrot:145,cucumber:130,sesame:9}],
    ['chicken-spinach','Hähnchen, Spinat und Mais',{chicken:155,spinach:90,corn:110,lemon:.3}],
    ['caprese-beans','Bohnen, Tomate und Mozzarella',{whiteBeans:190,tomato:160,mozzarella:85,basil:7}],
    ['kidney-pea','Kidneybohnen, Erbsen und Paprika',{beans:190,peas:125,paprika:130,lemon:.25}],
    ['salmon-bean','Lachs, weißen Bohnen und Gurke',{salmon:130,whiteBeans:150,cucumber:160,lemon:.35}],
  ]],
  ['noodles','Reisnudeln mit',25,[
    ['tofu-ginger','Ingwertofu und Karotten',{tofu:170,carrot:155,ginger:9,soy:9}],
    ['broccoli-chicken','Brokkoli und Hähnchen',{broccoli:180,chicken:155,soy:9,sesame:7}],
    ['mushroom-peas','Pilzen, Erbsen und Sesam',{mushrooms:165,peas:140,sesame:10,garlic:1}],
    ['salmon-pepper','Lachs und Paprikastreifen',{salmon:150,paprika:175,ginger:6,soy:8}],
    ['tahini-chickpea','Kichererbsen und Tahin',{chickpeas:155,spinach:100,tahini:18,lemon:.3}],
    ['turkey-zucchini','Putenhack und Zucchini',{turkey:150,zucchini:180,ginger:6,soy:8}],
    ['curry-coconut','Paprika und Kokoscurry',{paprika:160,tofu:140,coconut:65,curry:3}],
    ['bean-carrot','schwarzen Bohnen und Karotte',{blackBeans:150,carrot:155,sesame:8,lemon:.3}],
    ['cod-broccoli','Kabeljau und Brokkoli',{cod:160,broccoli:190,ginger:6,lemon:.25}],
  ]],
  ['omelette','Omelett mit',20,[
    ['mushroom-mozz','Champignons und Mozzarella',{mushrooms:175,mozzarella:55,onion:40}],
    ['pea-feta','Erbsen und Feta',{peas:160,feta:60,onion:40}],
    ['zucchini-tomato','Zucchini, Tomate und Basilikum',{zucchini:155,tomato:120,basil:6}],
    ['potato-spinach','Süßkartoffel und Spinat',{sweetpotato:100,spinach:90,onion:40}],
    ['corn-cheddar','Mais und Cheddar',{corn:110,cheddar:40,paprika:90}],
    ['tuna-pepper','Thunfisch und roter Paprika',{tuna:95,paprika:145,onion:40}],
    ['broccoli-feta','Brokkoli und Feta',{broccoli:160,feta:55,garlic:1}],
    ['black-tomato','schwarzen Bohnen und Tomaten',{blackBeans:115,tomato:130,pepper:.25}],
    ['spinach-cottage','Spinat, Pilzen und Hüttenkäse',{spinach:90,mushrooms:140,cottage:100}],
  ]],
  ['pan','Gemüsepfanne mit',25,[
    ['tahini-white','weißen Bohnen, Möhren und Tahin',{whiteBeans:215,carrot:145,peas:105,tahini:18}],
    ['tofu-sweet','Tofu, Süßkartoffel und Sesam',{tofu:185,sweetpotato:180,broccoli:110,sesame:9}],
    ['tuna-peas','Thunfisch, Erbsen und Pilzen',{tuna:135,peas:170,mushrooms:130,lemon:.25}],
    ['turkey-bean','Putenhack, Paprika und Kidneybohnen',{turkey:175,beans:125,paprika:150,sweetPaprika:2}],
    ['chicken-corn','Hähnchen, Mais und Zucchini',{chicken:175,corn:110,zucchini:150,curry:2}],
    ['cod-white','Kabeljau und weißen Bohnen',{cod:180,whiteBeans:155,tomato:175,basil:7}],
    ['chickpea-feta','Kichererbsen und gebröseltem Feta',{chickpeas:190,paprika:150,feta:65,onion:55}],
    ['black-mushroom','schwarzen Bohnen, Pilzen und Spinat',{blackBeans:205,mushrooms:170,spinach:95,garlic:1}],
    ['salmon-coconut','Lachs, Gemüse und Kokosmilch',{salmon:155,zucchini:155,carrot:100,coconut:65,curry:2}],
  ]],
  ['couscous','Couscous mit',25,[
    ['chickpea-carrot','Kichererbsen und Karotten',{chickpeas:140,carrot:145,tahini:17,lemon:.25}],
    ['pepper-feta','Paprika und Feta',{paprika:165,feta:70,peas:85,lemon:.2}],
    ['chicken-broccoli','Hähnchen und Brokkoli',{chicken:150,broccoli:175,garlic:1,lemon:.25}],
    ['white-zucchini','weißen Bohnen und Zucchini',{whiteBeans:145,zucchini:175,tomato:100,basil:6}],
    ['tuna-corn','Thunfisch und Mais',{tuna:125,corn:100,paprika:120,lemon:.25}],
    ['salmon-spinach','Lachs und Spinat',{salmon:135,spinach:115,carrot:90,lemon:.25}],
    ['tofu-mushroom','Tofu, Erbsen und Champignons',{tofu:150,peas:110,mushrooms:145,garlic:1}],
    ['black-tomato','schwarzen Bohnen und Tomate',{blackBeans:150,tomato:170,paprika:90,sweetPaprika:2}],
    ['turkey-ginger','Putenhack und Ingwermöhren',{turkey:145,carrot:140,peas:95,ginger:6}],
  ]],
];

for (const [family,prefix,time,variants] of mealFamilies) {
  for (const [slug,flavor,mix] of variants) {
    const asset = family === 'oven' && !mix.chicken ? 'food-sesame-tray.webp'
      : family === 'quinoa' && !mix.feta ? 'food-quinoa-pepper.webp' : `remy-family-${family}.webp`;
    addExpansionRecipe({id:`remy-${family}-${slug}`,title:`${prefix} ${flavor}`,time,kind:'meal',
      steps:cookingSteps(family,mix),asset,sharedPhoto:true});
  }
}

const bonusSnacks = [
  ['cheese-nachos','Überbackene Käse-Nachos',12,[
    ['Chips auf ein kleines Blech geben und mit geriebenem Cheddar bestreuen. Im vorgeheizten Ofen bei 200 °C 5–7 Minuten überbacken.', {chips:65,cheddar:45}],
    ['Tomaten fein würfeln und mit Zitronensaft mischen. Zu den warmen Nachos servieren.', {tomato:95,lemon:.2}, ['Überbackene Nachos']],
  ]],
  ['chocolate-banana-coins','Bananentaler mit Schokolade',20,[
    ['Banane in dicke Scheiben schneiden. Schokolade über einem warmen Wasserbad schmelzen.', {banana:120,darkChoc:30}],
    ['Scheiben bis zur Hälfte eintauchen und auf Backpapier etwa 10 Minuten im Kühlschrank fest werden lassen.', {}, ['Bananenscheiben','Geschmolzene Schokolade']],
  ]],
  ['cinnamon-sugar-toast','Zimt-Zucker-Toast',7,[
    ['Brot toasten. Mit wenig Öl bestreichen. Zucker und Zimt vermischen und über den warmen Toast streuen.', {bread:65,oil:6,sugar:12,cinnamon:1}],
  ]],
  ['crispy-wedges','Knusprige Kartoffelspalten',30,[
    ['Ofen auf 220 °C vorheizen. Kartoffeln in schmale Spalten schneiden, trocken tupfen und mit Öl und Paprikapulver mischen.', {potato:230,oil:10,sweetPaprika:2}],
    ['Einlagig verteilen und 20–22 Minuten backen. Nach der Hälfte wenden und zum Schluss salzen.', {salt:.4}, ['Gewürzte Kartoffelspalten']],
  ]],
  ['choco-yogurt-mousse','Schokoladen-Joghurtcreme',15,[
    ['Schokolade im Wasserbad schmelzen und kurz abkühlen lassen.', {darkChoc:32}],
    ['Joghurt glatt rühren, die flüssige Schokolade unterziehen und mit Kakaopulver bestäuben.', {yogurtLF:165,cocoa:4}, ['Geschmolzene Schokolade']],
  ]],
  ['tortilla-pizza','Mini-Tortillapizza',15,[
    ['Tortilla mit passierten Tomaten bestreichen und mit Paprikastreifen und Mozzarella belegen.', {tortilla:1,passata:50,paprika:65,mozzarella:65}],
    ['Im vorgeheizten Ofen bei 210 °C etwa 8–10 Minuten backen, bis der Käse schmilzt.', {}, ['Belegte Tortilla']],
  ]],
  ['choco-apple','Apfelspalten mit Erdnussmus und Schokolade',8,[
    ['Apfel in Spalten schneiden und mit Erdnussmus bestreichen. Schokolade grob hacken und darüberstreuen.', {apple:155,peanut:22,darkChoc:17}],
  ]],
  ['choco-walnut-dates','Datteln mit Walnüssen und Schokolade',15,[
    ['Datteln längs aufklappen und Walnüsse hineindrücken.', {dates:50,walnuts:15}],
    ['Schokolade im Wasserbad schmelzen und über die gefüllten Datteln träufeln. Kurz fest werden lassen.', {darkChoc:20}, ['Gefüllte Datteln']],
  ]],
  ['sweet-popcorn','Süßes Zimtpopcorn',12,[
    ['Öl in einem großen Topf erhitzen. Mais dazugeben, Deckel schließen und den Topf vorsichtig rütteln, bis zwischen den Pops mehrere Sekunden liegen.', {oil:8,popcorn:35}],
    ['Popcorn in eine Schüssel geben. Mit Zucker und Zimt mischen.', {sugar:12,cinnamon:1}, ['Frisches Popcorn']],
  ]],
  ['quesadilla','Käse-Quesadilla',12,[
    ['Tortilla zur Hälfte mit geriebenem Cheddar und Paprikastreifen belegen und zuklappen.', {tortilla:1,cheddar:45,paprika:60}],
    ['In einer trockenen Pfanne bei mittlerer Hitze je Seite rund 3 Minuten rösten. In Dreiecke schneiden.', {}, ['Gefüllte Tortilla']],
  ]],
  ['chocolate-strawberries','Schoko-Erdbeeren',20,[
    ['Erdbeeren waschen und gut trocknen. Schokolade behutsam im Wasserbad schmelzen.', {strawberry:155,darkChoc:35}],
    ['Erdbeeren halb eintauchen, auf Backpapier setzen und etwa 10 Minuten kühl stellen.', {}, ['Erdbeeren','Geschmolzene Schokolade']],
  ]],
  ['banana-pancake-bites','Kleine Bananenpfannkuchen',18,[
    ['Banane zerdrücken und mit Ei und Haferflocken verrühren.', {banana:100,egg:1,oatsGF:30}],
    ['In einer geölten Pfanne kleine Portionen ausbacken. Bei mittlerer Hitze wenden und vollständig durchgaren.', {oil:6}, ['Bananenteig']],
  ]],
  ['choco-mug-cake','Schoko-Tassenkuchen',10,[
    ['Mehl, Backpulver, Kakao und Zucker in einer großen mikrowellengeeigneten Tasse mischen. Wasser und Öl einrühren, bis keine Mehlnester mehr zu sehen sind.', {flour:36,bakingPowder:1.5,cocoa:8,sugar:18,oil:12}, [['Wasser',42,'ml']]],
    ['Bei circa 800 Watt 75–100 Sekunden garen. Wenn die Mitte noch flüssig ist, in 10-Sekunden-Schritten weitergaren. Kurz abkühlen lassen.', {}, ['Tasse mit Teig']],
  ]],
  ['cinnamon-apple-cup','Warmes Apfel-Zimt-Kompott',15,[
    ['Apfel würfeln. Mit Zimt, Zucker und einem Schuss Wasser 8–10 Minuten zugedeckt weich dünsten.', {apple:210,cinnamon:1,sugar:8}, [['Wasser',30,'ml']]],
  ]],
  ['cucumber-hummus-bites','Gurkenhäppchen mit Hummus',7,[
    ['Gurke in dicke Scheiben schneiden und mit Hummus bestreichen. Paprika klein würfeln und darauf verteilen.', {cucumber:165,hummus:65,paprika:75}],
  ]],
  ['caprese-bites','Tomaten-Mozzarella-Spieße',8,[
    ['Tomaten und Mozzarella mundgerecht schneiden. Mit Basilikum auf kleine Spieße stecken und mit Olivenöl beträufeln.', {tomato:125,mozzarella:80,basil:6,oil:5}],
  ]],
  ['choco-rice-cakes','Schoko-Reiswaffeln mit Erdnussmus',10,[
    ['Schokolade im Wasserbad schmelzen. Reiswaffeln mit Erdnussmus bestreichen und mit Schokolade beträufeln.', {darkChoc:20,riceCake:3,peanut:20}],
  ]],
  ['baked-choco-banana','Gebackene Schokobanane',20,[
    ['Banane schälen und längs einschneiden. Schokoladenstücke in den Einschnitt stecken. Bei 195 °C etwa 10–12 Minuten backen.', {banana:130,darkChoc:30}],
  ]],
  ['berry-biscuit-yogurt','Beerenjoghurt mit Keksbröseln',7,[
    ['Heidelbeeren waschen und Butterkekse zerbröseln. Joghurt, Beeren und Keksbrösel in ein Glas schichten.', {blueberries:90,biscuits:35,yogurt:175}],
  ]],
  ['apple-cheddar','Apfel und Cheddar',5,[
    ['Apfel und Cheddar in dünne Scheiben schneiden und zusammen servieren.', {apple:145,cheddar:40}],
  ]],
  ['paprika-popcorn','Paprika-Popcorn',12,[
    ['Öl erhitzen, Popcornmais zugeben und den Topf schließen. Vorsichtig rütteln, bis nur noch vereinzelt Körner aufplatzen.', {oil:8,popcorn:35}],
    ['Das fertige Popcorn mit Paprikapulver und Salz vermischen.', {sweetPaprika:2,salt:.35}, ['Frisches Popcorn']],
  ]],
  ['mini-bean-tacos','Kleine Bohnen-Tacos',15,[
    ['Bohnen abspülen, mit passierten Tomaten und Paprikapulver rund 5 Minuten erwärmen.', {blackBeans:100,passata:60,sweetPaprika:2}],
    ['Tortilla erwärmen und halbieren. Avocado und Tomaten würfeln. Tortillahälften damit und mit den warmen Bohnen füllen.', {tortilla:1,avocado:.25,tomato:80}, ['Warme Bohnenfüllung']],
  ]],
  ['banana-choco-wrap','Warmer Bananen-Schoko-Wrap',10,[
    ['Banane und Schokolade in Stücke schneiden, auf der Tortilla verteilen und diese einklappen.', {banana:105,darkChoc:25,tortilla:1}],
    ['In einer trockenen Pfanne bei mittlerer Hitze auf beiden Seiten je 2–3 Minuten rösten.', {}, ['Gefüllte Tortilla']],
  ]],
  ['cheese-toast','Käsetoast mit Basilikum',10,[
    ['Brot mit geriebenem Cheddar belegen. Unter dem vorgeheizten Ofengrill 4–6 Minuten überbacken und dabei im Blick behalten.', {bread:68,cheddar:45}],
    ['Basilikum fein schneiden und über dem heißen Toast verteilen.', {basil:5}, ['Überbackener Käsetoast']],
  ]],
  ['paprika-chickpeas','Geröstete Paprika-Kichererbsen',30,[
    ['Abgespülte Kichererbsen gut trocknen und mit Öl und edelsüßem Paprikapulver vermengen.', {chickpeas:160,oil:8,sweetPaprika:2}],
    ['Bei 220 °C auf einem Blech etwa 23–25 Minuten rösten und einmal wenden. Abschließend salzen.', {salt:.35}, ['Gewürzte Kichererbsen']],
  ]],
  ['cocoa-oat-balls','Kakao-Hafer-Bällchen',12,[
    ['Haferflocken, Kakao und Erdnussmus vermengen. Datteln fein hacken und unterkneten. Bei Bedarf einen Teelöffel Wasser dazugeben.', {oatsGF:30,cocoa:6,peanut:23,dates:32}],
    ['Die Masse zu kleinen Kugeln rollen und sofort servieren.', {}, ['Kakao-Hafer-Masse']],
  ]],
];

for (const [id,title,time,steps] of bonusSnacks) {
  addExpansionRecipe({id:`remy-snack-${id}`,title,time,kind:'snack',steps,asset:`remy-snack-${id}.webp`});
}
