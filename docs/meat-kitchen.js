// Rough reference values for raw meat per 100 g. Fat content varies by product.
for (const [id,label,ground,nutrition] of [
  ['groundBeef','Rinderhack',true,[176,20,0,10,4,0,0,0.18]],
  ['groundPork','Schweinehack',true,[207,18,0,15,5.5,0,0,0.18]],
  ['groundMixed','gemischtem Hack',true,[192,19,0,12.5,4.8,0,0,0.18]],
  ['beefStrips','Rinderstreifen',false,[139,22,0,5.7,2.3,0,0,0.16]],
  ['porkTenderloin','Schweinefilet',false,[120,22,0,3.5,1.2,0,0,0.14]],
]) {
  INGREDIENTS[id] = [id === 'groundMixed' ? 'Gemischtes Hackfleisch (Rind und Schwein)' : label,'g','Fisch & Fleisch'];
  expansionNutrition[id] = nutrition;
  meatCuts[id] = {label,ground};
  freshProtein.push(id);
}

const beefHack = 'groundBeef';
const porkHack = 'groundPork';
const mixedHack = 'groundMixed';
const beef = 'beefStrips';
const pork = 'porkTenderloin';

// Each group specifies three suitable cuts and five distinct preparations.
// The recipes use the existing portions, step ingredients and nutrient calculator.
const meatMenus = [
  ['pasta','Vollkornpasta',35,[beefHack,mixedHack,porkHack],[
    ['Tomatensugo und Möhren','Italien',{passata:160,carrot:65,onion:45,garlic:1,basil:5}],
    ['Paprika und schwarzen Oliven','Italien',{paprika:140,passata:140,olives:25,garlic:1}],
    ['Champignons und Pfefferjoghurt','Mitteleuropa',{mushrooms:165,onion:45,yogurtLF:75,pepper:0.65}],
    ['Spinat, Zitrone und Mozzarella','Italien',{spinach:95,zucchini:130,mozzarella:45,lemon:.35}],
    ['Ofenpaprika und weißen Bohnen','Mittelmeerraum',{bellPeppers:100,whiteBeans:85,passata:125,garlic:1,thyme:1}],
  ]],
  ['rice','Reispfanne',35,[beef,pork,beefHack],[
    ['Paprika, Erbsen und Kreuzkümmel','Spanien',{paprika:130,peas:75,onion:50,cumin:2,sweetPaprika:2}],
    ['Brokkoli, Sesam und Miso','Japan',{broccoli:165,ginger:6,miso:10,sesame:8}],
    ['Champignons und schwarzem Pfeffer','China',{mushrooms:140,paprika:110,onion:50,soy:7,pepper:.65}],
    ['Zucchini, Feta und Dill','Griechenland',{zucchini:165,onion:40,feta:45,dill:4,lemon:.3}],
    ['Rotkohl, Mais und Limette','Mexiko / Tex-Mex',{redCabbage:100,corn:75,carrot:60,lime:.4,cumin:2}],
  ]],
  ['potato','Kartoffelpfanne',35,[pork,mixedHack,porkHack],[
    ['Champignons und Dijon-Senf','Frankreich',{mushrooms:155,onion:45,mustard:12,thyme:1}],
    ['Paprika und Zwiebeln','Ungarn',{paprika:170,onion:60,sweetPaprika:4,yogurtLF:45}],
    ['Apfel und Rotkohl','Deutschland',{apple:90,redCabbage:115,onion:55,mustard:8}],
    ['Erbsen, Möhren und Dill-Joghurt','Nordeuropa',{peas:90,carrot:100,dill:4,yogurtLF:65}],
    ['Paprika, Spinat und Knoblauch','Spanien',{bellPeppers:110,spinach:85,garlic:1,sweetPaprika:2}],
  ]],
  ['stew','Eintopf',45,[beefHack,mixedHack,porkHack],[
    ['Kidneybohnen und Mais','Mexiko / Tex-Mex',{beans:120,corn:70,passata:145,onion:40,cumin:2,sweetPaprika:3}],
    ['Kürbis, Kichererbsen und Kokosmilch','Indien / Südasien',{pumpkin:145,chickpeas:95,coconut:60,curry:3,ginger:7}],
    ['weißen Bohnen und Thymian','Frankreich',{whiteBeans:145,carrot:100,passata:90,thyme:1,garlic:1}],
    ['schwarzen Bohnen und Paprika','Mexiko / Tex-Mex',{blackBeans:130,paprika:140,passata:110,lime:.3,cumin:2}],
    ['Süßkartoffeln, Datteln und Zimt','Nordafrika / Maghreb',{sweetpotato:145,dates:22,onion:55,passata:105,cinnamon:.8,cumin:2}],
  ]],
  ['wrap','Gefüllte Wraps',30,[beefHack,pork,beef],[
    ['Mais, Avocado und Limette','Mexiko / Tex-Mex',{corn:60,avocado:.4,tomato:95,lime:.3,cumin:2}],
    ['Gurke, Minze und Tahin','Levante',{cucumber:105,carrot:80,mint:4,tahini:16,lemon:.3}],
    ['Rotkohl, Sesam und Gochujang','Korea',{redCabbage:95,carrot:65,cucumber:65,gochujang:10,sesame:7}],
    ['gerösteter Paprika und schwarzen Bohnen','Mexiko / Tex-Mex',{bellPeppers:80,blackBeans:85,tomato:65,lime:.3}],
    ['Feta, Gurke und Oliven','Griechenland',{feta:45,cucumber:100,olives:20,tomato:80,dill:3}],
  ]],
  ['noodles','Reisnudelpfanne',30,[beef,pork,porkHack],[
    ['Spinat, Möhren und Ingwer','China',{spinach:85,carrot:85,ginger:8,soy:8,sesame:7}],
    ['Brokkoli und Kokos-Limetten-Sauce','Thailand',{broccoli:160,onion:45,coconut:65,lime:.35,curry:2}],
    ['Paprika und Erdnuss-Ingwer-Sauce','Thailand',{paprika:140,ginger:8,peanut:18,lime:.35,soy:7}],
    ['Pilzen und Gochujang','Korea',{mushrooms:145,spinach:75,gochujang:12,garlic:1,sesame:7}],
    ['Kürbis und Miso-Sesam-Sauce','Japan',{pumpkin:155,peas:75,miso:10,sesame:7}],
  ]],
  ['oven','Ofengemüse',50,[beef,mixedHack,pork],[
    ['Kartoffeln, Brokkoli und Senf','Deutschland',{potato:190,broccoli:130,mustard:12,onion:45}],
    ['Kürbis, Karotten und Thymian','Frankreich',{pumpkin:160,carrot:120,thyme:1,garlic:1}],
    ['Süßkartoffeln, Kichererbsen und Tahin','Levante',{sweetpotato:155,chickpeas:85,tahini:16,lemon:.35,cumin:2}],
    ['Zucchini, Paprika und Feta','Griechenland',{zucchini:140,paprika:140,feta:45,olives:25}],
    ['Kartoffeln, Rotkohl und Apfel','Nordeuropa',{potato:190,redCabbage:110,apple:85,mustard:10}],
  ]],
  ['balls','Hackbällchen',40,[beefHack,porkHack,mixedHack],[
    ['in Tomaten-Basilikum-Sauce','Italien',{passata:175,onion:45,basil:5,garlic:1}],
    ['in Paprika-Joghurt-Sauce','Ungarn',{paprika:160,onion:45,sweetPaprika:3,yogurtLF:75}],
    ['mit Minzjoghurt und Gurkensalat','Levante',{yogurtLF:90,cucumber:125,mint:5,lemon:.3}],
    ['in Ingwer-Kokos-Sauce','Thailand',{coconut:90,paprika:120,ginger:8,lime:.35}],
    ['in Pilz-Thymian-Sauce','Mitteleuropa',{mushrooms:155,onion:45,thyme:1,yogurtLF:75}],
  ]],
  ['pan','Gemüsepfanne',30,[beef,pork,porkHack],[
    ['Brokkoli und Senfjoghurt','Mitteleuropa',{broccoli:170,onion:45,mustard:10,yogurtLF:70}],
    ['Zucchini, Kräutern und Tomate','Mittelmeerraum',{zucchini:165,passata:125,basil:5,thyme:1}],
    ['Paprika, weißen Bohnen und Oliven','Spanien',{paprika:140,whiteBeans:115,olives:25,sweetPaprika:2}],
    ['Rotkohl, Spinat und Sesam','China',{redCabbage:135,spinach:75,sesame:8,soy:8,ginger:6}],
    ['Kürbis, Apfel und Kreuzkümmel','International',{pumpkin:155,apple:85,onion:40,cumin:2,pepper:.4}],
  ]],
  ['couscous','Couscous-Pfanne',35,[beefHack,mixedHack,beef],[
    ['Karotten, Datteln und Zitronensaft','Nordafrika / Maghreb',{carrot:160,dates:24,lemon:.35,cumin:2,cinnamon:.6}],
    ['Kürbis und Kichererbsen','Nordafrika / Maghreb',{pumpkin:170,chickpeas:95,onion:45,cumin:2}],
    ['Zucchini, Oliven und Minze','Nordafrika / Maghreb',{zucchini:165,olives:25,mint:4,lemon:.3,cumin:2}],
    ['Röstpaprika und Tahin','Levante',{bellPeppers:110,carrot:90,tahini:17,lemon:.3,cumin:2}],
    ['Spinat, weißen Bohnen und Tomate','Mittelmeerraum',{spinach:90,whiteBeans:85,passata:125,garlic:1,basil:4}],
  ]],
];

function meatballSteps(id,sauce) {
  const fresh = Object.fromEntries(Object.entries(sauce).filter(([key]) => finishNames.includes(key) || key === 'cucumber'));
  const heated = removeIngredients(sauce,Object.keys(fresh));
  const isSalad = Object.hasOwn(fresh,'cucumber');
  const prep = isSalad
    ? 'Gurke auf einem sauberen Brett in Scheiben schneiden. Joghurt mit gehackter Minze und Zitronensaft verrühren. Über die Gurken geben.'
    : `${ingredientNames(heated)} vorbereiten. Gemüse fein schneiden, Gewürze bereitlegen und in Olivenöl anschwitzen. Bei Bedarf etwas Wasser zugeben und 8–10 Minuten köcheln lassen.`;
  const serving = isSalad
    ? 'Den Gurkensalat mit den heißen Hackbällchen servieren.'
    : `${Object.keys(fresh).length ? `Die Pfanne vom Herd nehmen und ${ingredientNames(fresh)} unterrühren. ` : ''}Hackbällchen mit der Sauce servieren.`;
  return [
    [prep,isSalad ? fresh : {...heated,oil:5}],
    ['Hackfleisch mit Ei, Haferflocken und Salz mischen und zu kleinen Bällchen formen. Hände und Geräte nach Kontakt mit rohem Fleisch reinigen.', {[id]:150,egg:.5,oatsGF:18,salt:.45}],
    ['Bällchen in Olivenöl rundherum anbraten und vollständig durchgaren. An allen Stellen mindestens 70 °C für 2 Minuten erreichen.', {oil:6}, ['Geformte Hackbällchen']],
    [serving,isSalad ? {} : fresh,[isSalad ? 'Gurkensalat' : 'Gegarte Saucenbasis','Gegarte Hackbällchen']],
  ];
}

for (const [family,name,time,cuts,recipes] of meatMenus) {
  for (const [index,[side,cuisine,mix]] of recipes.entries()) {
    for (const cut of cuts) {
      const namePart = meatCuts[cut].label;
      const steps = family === 'balls' ? meatballSteps(cut,mix) : cookingSteps(family,{...mix,[cut]:150});
      addExpansionRecipe({
        id:`meat-${family}-${index+1}-${cut}`,title:family === 'balls' ? `${name} aus ${namePart} ${side}` : `${name} mit ${namePart}, ${side}`,
        time,kind:'meal',cuisine,steps,asset:`remy-family-${family === 'balls' ? 'pan' : family}.webp`,sharedPhoto:true,
      });
    }
  }
}
