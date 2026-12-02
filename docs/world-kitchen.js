// Recipe quantities and estimated nutrition are per portion.
const worldIngredients = {
  olives:['Schwarze Oliven, entsteint','g','Vorrat',[115,0.8,3,11,2,0,3,1.8]],
  pumpkin:['Hokkaido, entkernt','g','Obst & Gemüse',[63,1.7,12,0.6,0.1,4,2.4,0]],
  redCabbage:['Rotkohl','g','Obst & Gemüse',[31,1.4,5,0.2,0,3.8,2.1,0.07]],
  bellPeppers:['Geröstete Paprika aus dem Glas, abgetropft','g','Vorrat',[31,1,5,0.4,0.1,4,1.5,0.6]],
  miso:['Reis-Miso, glutenfrei gekennzeichnet','g','Vorrat',[195,12,22,6,1,6,5,11]],
  gochujang:['Gochujang mit Weizen','g','Vorrat',[220,4,44,2,0.4,22,3,6]],
  mint:['Minze','g','Obst & Gemüse',[44,3.3,2,0.7,0.2,0,6.8,0.08]],
  dill:['Dill','g','Obst & Gemüse',[43,3.5,5,1.1,0.1,0,2.1,0.15]],
  lime:['Limette','Stk.','Obst & Gemüse',[25,0.4,8,0.1,0,1.7,0.4,0]],
  cumin:['Kreuzkümmel, gemahlen','g','Gewürze',[375,18,34,22,1.5,2,11,0.4]],
  thyme:['Thymian, getrocknet','g','Gewürze',[276,9,27,7,2.7,2,37,0.14]],
  mustard:['Dijon-Senf','g','Vorrat',[150,7,6,11,0.6,3,3,5.5]],
  honey:['Honig','g','Vorrat',[304,0.3,76,0,0,76,0,0.01]],
  maple:['Ahornsirup','g','Vorrat',[260,0,67,0,0,60,0,0.03]],
  chia:['Chiasamen','g','Vorrat',[486,17,8,31,3.3,0,34,0.04]],
};
for (const [key,[name,unit,department,nutrition]] of Object.entries(worldIngredients)) {
  INGREDIENTS[key] = [name,unit,department];
  expansionNutrition[key] = nutrition;
}
unitWeights.lime = 30;

const worldBases = {
  pasta:['Vollkornpasta',30], rice:['Reispfanne',35], quinoa:['Quinoa-Bowl',30],
  potato:['Kartoffelpfanne',35], soup:['Suppe',40], stew:['Eintopf',40],
  oven:['Ofenblech',45], wrap:['Wraps',30], salad:['Salat',30],
  noodles:['Reisnudelpfanne',30], omelette:['Omelette',25], pan:['Gemüsepfanne',30],
  couscous:['Couscous-Pfanne',30],
};

// Each region pairs five specified fillings with three suitable preparations.
const worldMenus = [
  ['italia','Italien',['pasta','soup','pan'],{basil:6,garlic:1},[
    ['Zucchini, weißen Bohnen und Oliven',{zucchini:160,whiteBeans:145,olives:25,passata:110}],
    ['Paprika, Pute und Oliven',{paprika:150,onion:50,turkey:150,olives:30}],
    ['Kürbis, Spinat und Mozzarella',{pumpkin:180,spinach:85,mozzarella:70}],
    ['Kirschtomaten, Erbsen und Thunfisch',{tomato:180,peas:110,tuna:100}],
    ['Champignons, Kichererbsen und Tomatensugo',{mushrooms:170,chickpeas:145,passata:135}],
  ]],
  ['hellas','Griechenland',['rice','oven','salad'],{lemon:.35,olives:25},[
    ['Hähnchen, Paprika und Feta',{chicken:155,paprika:160,feta:55}],
    ['Kichererbsen, Zucchini und Minze',{chickpeas:145,zucchini:170,mint:5}],
    ['Kabeljau, Kirschtomaten und Feta',{cod:160,tomato:150,feta:45}],
    ['weißen Bohnen, Paprika und Zitronenjoghurt',{whiteBeans:145,paprika:150,yogurt:65}],
    ['Brokkoli, roten Zwiebeln und Feta',{broccoli:195,onion:55,feta:70}],
  ]],
  ['iberia','Spanien',['rice','potato','omelette'],{sweetPaprika:3,garlic:1},[
    ['gerösteter Paprika, Thunfisch und Erbsen',{bellPeppers:110,tuna:100,peas:95}],
    ['Paprika, Oliven und Kichererbsen',{paprika:160,olives:25,chickpeas:135}],
    ['Spinat, weißen Bohnen und gerösteter Paprika',{spinach:100,whiteBeans:135,bellPeppers:85}],
    ['Hähnchen, Tomaten und Paprikawürze',{chicken:145,tomato:145,onion:45}],
    ['Zucchini, Mais und Oliven',{zucchini:170,corn:110,olives:25}],
  ]],
  ['pannon','Ungarn',['potato','stew','pan'],{sweetPaprika:5,onion:55},[
    ['Pilzen, Paprika und Joghurt',{mushrooms:165,paprika:130,yogurt:70}],
    ['Putenhack, Tomate und Kidneybohnen',{turkey:145,passata:115,beans:90}],
    ['Kürbis, Erbsen und Paprika',{pumpkin:190,peas:110,paprika:110}],
    ['Hähnchen, Möhren und Paprikajoghurt',{chicken:145,carrot:180,yogurt:65}],
    ['weißen Bohnen, Paprika und Knoblauch',{whiteBeans:150,paprika:160,garlic:1}],
  ]],
  ['provence','Frankreich',['oven','soup','rice'],{thyme:1,garlic:1},[
    ['Zucchini, Tomaten und provenzalischen Kräutern',{zucchini:165,tomato:160,whiteBeans:95}],
    ['Hähnchen, Kürbis und Dijon-Senf',{chicken:145,pumpkin:180,mustard:12}],
    ['Kabeljau, Paprika und Oliven',{cod:160,paprika:155,olives:25}],
    ['Pilzen, weißen Bohnen und Zitrone',{mushrooms:170,whiteBeans:140,lemon:.35}],
    ['Möhren, Kichererbsen und Thymianjoghurt',{carrot:185,chickpeas:130,yogurt:70}],
  ]],
  ['hausmann','Deutschland',['potato','soup','oven'],{mustard:10,onion:45},[
    ['Pute, Rotkohl und Apfel',{turkey:150,redCabbage:160,apple:85}],
    ['Möhren, Erbsen und Hüttenkäse mit Dill',{carrot:140,peas:125,cottage:70,dill:4}],
    ['Pilzen, Spinat und körnigem Frischkäse',{mushrooms:150,spinach:95,cottage:90}],
    ['weißen Bohnen, Möhren und Thymian',{whiteBeans:155,carrot:155,thyme:1}],
    ['Kürbis, Apfel und Senfjoghurt',{pumpkin:200,apple:90,yogurt:80}],
  ]],
  ['mex','Mexiko / Tex-Mex',['wrap','rice','salad'],{lime:.5,cumin:2},[
    ['schwarzen Bohnen, Rotkohl und Mais',{blackBeans:145,redCabbage:90,corn:90}],
    ['Pute, Paprika und Avocado',{turkey:150,paprika:160,avocado:.4}],
    ['Kürbis, schwarzen Bohnen und Tomaten',{pumpkin:185,blackBeans:125,tomato:105}],
    ['Hähnchen, Mais und Cheddar',{chicken:155,corn:105,cheddar:40}],
    ['Kidneybohnen, Avocado und gerösteter Paprika',{beans:145,avocado:.4,bellPeppers:105}],
  ]],
  ['maghreb','Nordafrika / Maghreb',['couscous','stew','oven'],{cumin:2,cinnamon:1,lemon:.3},[
    ['Kürbis, Kichererbsen und Datteln',{pumpkin:180,chickpeas:135,dates:24}],
    ['Möhren, weißen Bohnen und Minze',{carrot:180,whiteBeans:135,mint:5}],
    ['Hähnchen, Paprika und Zitronenoliven',{chicken:150,paprika:170,olives:25}],
    ['Süßkartoffel, Spinat und Kichererbsen',{sweetpotato:160,spinach:90,chickpeas:125}],
    ['Zucchini, Tomaten und Datteln',{zucchini:165,tomato:150,dates:22,whiteBeans:100}],
  ]],
  ['levant','Levante',['quinoa','wrap','salad'],{tahini:18,lemon:.4,mint:5},[
    ['Kichererbsen, Rotkohl und Tahin',{chickpeas:145,redCabbage:120,carrot:85}],
    ['Hähnchen, Gurke und Minzjoghurt',{chicken:155,cucumber:140,yogurt:70}],
    ['gerösteter Paprika, weißen Bohnen und Gurke',{bellPeppers:110,whiteBeans:145,cucumber:110}],
    ['Zucchini, Tomaten und Zitronen-Hummus',{zucchini:165,tomato:130,hummus:55}],
    ['Möhren, Kichererbsen und Datteln',{carrot:155,chickpeas:145,dates:24}],
  ]],
  ['india','Indien',['rice','potato','stew'],{curry:3,cumin:2,ginger:7},[
    ['Kichererbsen, Spinat und Tomaten',{chickpeas:155,spinach:95,passata:130}],
    ['Hähnchen, Erbsen und Curryjoghurt',{chicken:150,peas:120,yogurt:75}],
    ['Kürbis, weißen Bohnen und Kokos',{pumpkin:185,whiteBeans:140,coconut:65}],
    ['Brokkoli, Möhren und Kichererbsen',{broccoli:170,carrot:105,chickpeas:125}],
    ['Süßkartoffel, Paprika und Currytomate',{sweetpotato:150,paprika:140,passata:130,peas:90}],
  ]],
  ['nippon','Japan',['noodles','rice','pan'],{miso:10,sesame:7},[
    ['Lachs, Spinat und Miso',{salmon:140,spinach:100,carrot:75}],
    ['Tofu, Pilzen und Miso',{tofu:170,mushrooms:180,ginger:7}],
    ['Hähnchen, Zucchini und Miso-Sesam',{chicken:155,zucchini:170}],
    ['Kürbis, Erbsen und Miso',{pumpkin:180,peas:115}],
    ['Kabeljau, Brokkoli und Miso',{cod:165,broccoli:190,ginger:7}],
  ]],
  ['wok','China',['noodles','rice','pan'],{soy:8,ginger:8,garlic:1},[
    ['Tofu, Rotkohl und Sesam',{tofu:170,redCabbage:125,carrot:85,sesame:8}],
    ['Hähnchen, Brokkoli und Ingwer',{chicken:150,broccoli:170,onion:45}],
    ['Pute, Paprika und Erdnusssauce',{turkey:150,paprika:165,peanut:18}],
    ['Pilzen, Spinat und Sesam',{mushrooms:165,spinach:95,peas:110,sesame:8}],
    ['Zucchini, Tofu und ingwerwürziger Erdnusssauce',{tofu:165,zucchini:180,peanut:18}],
  ]],
  ['thai','Thailand',['noodles','rice','stew'],{coconut:75,lime:.5,ginger:7},[
    ['Hähnchen, Paprika und Limettenkokos',{chicken:155,paprika:145,carrot:80}],
    ['Tofu, Brokkoli und Kokos-Erdnuss',{tofu:165,broccoli:165,peanut:16}],
    ['Kabeljau, Kürbis und Limette',{cod:160,pumpkin:180}],
    ['Süßkartoffel, Kichererbsen und Curry-Kokos',{sweetpotato:150,chickpeas:125,curry:3}],
    ['Pilzen, Erbsen und Ingwer-Kokos',{mushrooms:170,peas:130,spinach:70}],
  ]],
  ['seoul','Korea',['noodles','rice','pan'],{gochujang:14,sesame:8,garlic:1},[
    ['Pute, Rotkohl und Gochujang',{turkey:150,redCabbage:135,carrot:85}],
    ['Tofu, Paprika und scharfer Sesamsauce',{tofu:175,paprika:165}],
    ['Lachs, Zucchini und Gochujang',{salmon:140,zucchini:175}],
    ['Brokkoli, Pilzen und Gochujang',{broccoli:165,mushrooms:150,peas:85}],
    ['Hähnchen, Kürbis und Gochujang',{chicken:145,pumpkin:175}],
  ]],
  ['nordic','Nordeuropa',['potato','oven','salad'],{dill:5,lemon:.35},[
    ['Lachs, Möhren und Dilljoghurt',{salmon:140,carrot:175,yogurt:75}],
    ['Erbsen, Gurke und körnigem Frischkäse',{peas:150,cucumber:140,cottage:90}],
    ['Kabeljau, Brokkoli und Dill-Senf-Dressing',{cod:165,broccoli:180,mustard:12}],
    ['weißen Bohnen, Rotkohl und Apfel',{whiteBeans:145,redCabbage:140,apple:95}],
    ['Hähnchen, Kürbis und Dill-Senf-Joghurt',{chicken:150,pumpkin:170,mustard:10,yogurt:65}],
  ]],
];

// These ingredients belong to the finishing sauce rather than the frying step.
finishNames.push('miso','gochujang','tahini','peanut','lime','mint','dill','mustard','olives','hummus');
spiceNames.push('cumin','thyme','cinnamon');

for (const [region,cuisine,families,seasoning,combinations] of worldMenus) {
  for (const family of families) {
    const [name,time] = worldBases[family];
    for (const [index,[topping,mix]] of combinations.entries()) {
      const steps = cookingSteps(family,{...seasoning,...mix});
      addExpansionRecipe({
        id:`world-${region}-${family}-${index+1}`,title:`${name} mit ${topping}`,time,kind:'meal',
        steps,asset:`remy-family-${family}.webp`,sharedPhoto:true,cuisine,
      });
    }
  }
}

const worldSnacks = [
  ['skyr','Skyrcreme',7,'sweet','Island','food-skyr-bowl.webp',{skyrLF:170},
    'Den Skyr glatt rühren. Die Zutaten für das Topping vorbereiten, größere Stücke klein schneiden und auf dem Skyr verteilen.',[
    ['mit Erdbeeren und Chia',{strawberry:105,chia:9}],
    ['mit Apfel, Datteln und Zimt',{apple:90,dates:20,cinnamon:1}],
    ['mit Kakao und Walnüssen',{cocoa:6,walnuts:15,maple:7}],
    ['mit Banane und Heidelbeeren',{banana:70,blueberries:70}],
    ['mit Schokolade und Erdbeeren',{darkChoc:14,strawberry:100}],
  ]],
  ['shake','Fruchtshake',6,'sweet','International','food-berry-smoothie.webp',{yogurtLF:140},
    'Obst waschen oder schälen. Alle Zutaten mit 75 ml kaltem Wasser pürieren.',[
    ['mit Erdbeeren und Limette',{strawberry:145,lime:.25}],
    ['mit Apfel, Banane und Zimt',{apple:100,banana:70,cinnamon:1}],
    ['mit Heidelbeeren und Minze',{blueberries:140,mint:3}],
    ['mit Banane und Kakao',{banana:100,cocoa:7}],
    ['mit Erdbeeren, Banane und Kokos',{strawberry:90,banana:70,coconut:45}],
  ]],
  ['muesli','Knuspermüsli',12,'sweet','Schweiz','food-apple-porridge.webp',{oatsGF:30,yogurtLF:120},
    'Haferflocken bei mittlerer Hitze 3–4 Minuten trocken anrösten. Abkühlen lassen, dann mit Joghurt und klein geschnittenen bzw. gehackten Toppings anrichten.',[
    ['mit Apfel und Honig',{apple:100,honey:8}],
    ['mit Heidelbeeren und Chia',{blueberries:90,chia:8}],
    ['mit Erdbeeren und Schokoraspeln',{strawberry:95,darkChoc:12}],
    ['mit Walnüssen und Datteln',{walnuts:12,dates:22}],
    ['mit Banane und Ahornsirup',{banana:80,maple:7}],
  ]],
  ['flakes','Pfannenporridge',14,'sweet','International','food-banana-oats.webp',{oatsGF:35},
    'Haferflocken mit 160 ml Wasser etwa 5 Minuten leise köcheln lassen. Zutaten klein schneiden oder hacken und darunterrühren. Warm servieren.',[
    ['mit Erdbeeren und Minze',{strawberry:110,mint:2}],
    ['mit Kokos und Datteln',{coconut:45,dates:22}],
    ['mit Apfel und Chia',{apple:110,chia:8}],
    ['mit Blaubeeren und Schokolade',{blueberries:85,darkChoc:12}],
    ['mit Banane und Walnuss',{banana:75,walnuts:12}],
  ]],
  ['fruit','Obstsalat',8,'sweet','International','food-warm-apple-walnut.webp',{},
    'Früchte waschen, putzen und mundgerecht schneiden. Limetten- oder Zitronensaft, Nüsse oder Gewürze aus der Zutatenliste direkt untermischen.',[
    ['mit Apfel, Erdbeeren und Minze',{apple:100,strawberry:95,mint:3,lime:.25}],
    ['mit Banane, Heidelbeeren und Limette',{banana:95,blueberries:95,lime:.25}],
    ['mit Erdbeeren, Walnüssen und Honig',{strawberry:150,walnuts:12,honey:7}],
    ['mit Apfel, Datteln und Zimt',{apple:135,dates:20,cinnamon:1,lemon:.25}],
    ['mit Erdbeeren, Heidelbeeren und Kakao-Nuss-Topping',{strawberry:90,blueberries:85,cocoa:4,walnuts:12}],
  ]],
  ['crumble','Kleiner Hafer-Crumble',28,'sweet','Vereinigtes Königreich','remy-snack-cinnamon-apple-cup.webp',{oatsGF:26,oil:6,maple:8},
    'Ofen auf 210 °C Ober-/Unterhitze vorheizen. Obst klein schneiden und in eine flache feuerfeste Form geben. Haferflocken mit Öl, Sirup und den übrigen Zutaten vermengen und darüberstreuen. 15–18 Minuten backen.',[
    ['mit Apfel und Zimt',{apple:135,cinnamon:1}],
    ['mit Erdbeeren und Walnüssen',{strawberry:130,walnuts:12}],
    ['mit Heidelbeeren und Chia',{blueberries:130,chia:8}],
    ['mit Banane und Kakao',{banana:120,cocoa:6}],
    ['mit Apfel und Datteln',{apple:115,dates:18}],
  ]],
  ['energy','Dattel-Energiebällchen',12,'sweet','International','remy-snack-cocoa-oat-balls.webp',{dates:40,oatsGF:20},
    'Datteln fein hacken oder pürieren. Mit den anderen Zutaten und bei Bedarf einem Teelöffel Wasser verkneten. Mit feuchten Händen in kleine Kugeln rollen.',[
    ['mit Kakao und Erdnussmus',{cocoa:5,peanut:16}],
    ['mit Walnuss und Zimt',{walnuts:16,cinnamon:1}],
    ['mit Schokostückchen und Chia',{darkChoc:13,chia:8}],
    ['mit Sesam und Erdnuss',{sesame:12,peanut:14}],
    ['mit Kakao und Walnüssen',{cocoa:5,walnuts:18}],
  ]],
  ['toast','Geröstetes Vollkornbrot',15,'savory','International','remy-snack-cheese-toast.webp',{bread:75},
    'Brot toasten. Gemüse waschen und fein schneiden. Das Brot mit den Zutaten belegen, Aufstrich zuerst verstreichen und Kräuter darübergeben.',[
    ['mit Hummus, Rotkohl und Limette',{hummus:45,redCabbage:45,lime:.25}],
    ['mit Feta, Oliven und Tomate',{feta:40,olives:20,tomato:85}],
    ['mit Avocado, Mais und Kreuzkümmel',{avocado:.4,corn:60,cumin:1,lime:.25}],
    ['mit Hüttenkäse, Apfel und Dill',{cottage:65,apple:60,dill:3}],
    ['mit Thunfisch, Paprika und Senf',{tuna:65,bellPeppers:70,mustard:8}],
  ]],
  ['quesadilla','Knusprige Quesadilla',18,'savory','Mexiko / Tex-Mex','remy-snack-quesadilla.webp',{tortilla:1,cheddar:38},
    'Füllung klein schneiden, auf die Hälfte der Tortilla verteilen und mit Käse belegen. Zuklappen. In einer trockenen Pfanne auf jeder Seite 3–4 Minuten rösten, bis der Käse geschmolzen ist. In Stücke schneiden.',[
    ['mit Mais und Paprika',{corn:55,bellPeppers:55}],
    ['mit schwarzen Bohnen und Kreuzkümmel',{blackBeans:75,cumin:1}],
    ['mit Spinat und Thunfisch',{spinach:35,tuna:55}],
    ['mit gerösteter Paprika und Kidneybohnen',{bellPeppers:50,beans:70}],
    ['mit Tomate, Mais und Paprikapulver',{tomato:55,corn:45,sweetPaprika:1}],
  ]],
  ['croccante','Überbackene Mini-Toasts',20,'savory','Italien','remy-snack-tortilla-pizza.webp',{bread:70,mozzarella:55},
    'Ofen auf 220 °C vorheizen. Brot in kleine Stücke teilen, Gemüse schneiden und alle Zutaten darauf verteilen. Rund 8–10 Minuten auf mittlerer Schiene backen.',[
    ['mit Kirschtomate und Basilikum',{tomato:75,basil:4}],
    ['mit Thunfisch und Oliven',{tuna:60,olives:20}],
    ['mit Paprika und weißen Bohnen',{bellPeppers:65,whiteBeans:55}],
    ['mit Spinat und Knoblauch',{spinach:35,garlic:.5}],
    ['mit Zucchini und Tomatensauce',{zucchini:75,passata:45}],
  ]],
  ['dip','Rohkost mit Hummus',12,'savory','Levante','food-hummus-sticks.webp',{hummus:55},
    'Gemüse waschen und in Stifte oder Scheiben schneiden. Die angegebenen Kräuter und Gewürze oder Zitronen- bzw. Limettensaft unter den Hummus rühren und als Dip servieren.',[
    ['mit Möhre, Rotkohl und Kreuzkümmel',{carrot:100,redCabbage:55,cumin:1}],
    ['mit Gurke, Radieschen und Minze',{cucumber:110,radish:65,mint:4}],
    ['mit Paprika, Möhre und Limette',{paprika:100,carrot:85,lime:.3}],
    ['mit Radieschen, Paprika und Zitrone',{radish:75,paprika:95,lemon:.3}],
    ['mit Gurke, Möhre und Sesam',{cucumber:100,carrot:85,sesame:7}],
  ]],
  ['bites','Gurkenhäppchen',12,'savory','International','remy-snack-cucumber-hummus-bites.webp',{cucumber:160},
    'Gurke waschen und in dicke Scheiben schneiden. Übrige Zutaten hacken, zerdrücken oder glatt rühren und auf den Gurkenscheiben verteilen.',[
    ['mit Thunfisch und Dilljoghurt',{tuna:75,yogurtLF:45,dill:4}],
    ['mit Avocado und Mais',{avocado:.4,corn:50,lime:.25}],
    ['mit Feta und Tomate',{feta:50,tomato:65}],
    ['mit Hüttenkäse und Paprikawürfeln',{cottage:75,bellPeppers:60}],
    ['mit weißen Bohnen und Senf',{whiteBeans:80,mustard:8}],
  ]],
  ['kicher','Kichererbsen-Crunch',29,'savory','International','remy-snack-paprika-chickpeas.webp',{chickpeas:130,oil:5},
    'Ofen auf 220 °C vorheizen. Kichererbsen abspülen, gründlich trocken tupfen, mit Öl mischen und in einer Lage ausbreiten. Bei 220 °C 16–20 Minuten rösten, einmal wenden. Die Gewürze oder Kräuter am Ende untermischen.',[
    ['mit Kreuzkümmel und Zimt',{cumin:2,cinnamon:1}],
    ['mit Curry und Sesam',{curry:2,sesame:7}],
    ['mit Thymian und schwarzem Pfeffer',{thyme:1,pepper:.4}],
    ['mit Knoblauch und Zitronensaft',{garlic:.5,lemon:.2}],
    ['mit Miso und Ingwer',{miso:7,ginger:4}],
  ]],
  ['pops','Gewürzpopcorn',10,'savory','USA','remy-snack-paprika-popcorn.webp',{popcorn:32,oil:6},
    'Öl in einem Topf erhitzen und den Mais hineingeben. Den Deckel schließen und den Topf gelegentlich rütteln. Sobald die Körner nur noch vereinzelt aufpoppen, den Topf vom Herd nehmen und das Popcorn würzen.',[
    ['mit Curry und Salz',{curry:2,salt:.35}],
    ['mit Kreuzkümmel und Paprika',{cumin:1,sweetPaprika:2}],
    ['mit Sesam und Paprika',{sesame:7,sweetPaprika:2}],
    ['mit Thymian und Pfeffer',{thyme:1,pepper:.3}],
    ['mit Zimt und Chili-Sesam',{cinnamon:.5,gochujang:6,sesame:6}],
  ]],
  ['frittata','Mini-Pfannenfrittata',22,'savory','Italien','remy-family-omelette.webp',{egg:2,oil:5},
    'Gemüse sehr fein schneiden und in Öl 6–8 Minuten braten. Eier verquirlen und über das Gemüse gießen. Weitere Zutaten verteilen und zugedeckt bei geringer Hitze garen, bis alles vollständig gestockt ist.',[
    ['mit Erbsen und Mozzarella',{peas:80,mozzarella:45}],
    ['mit Spinat und Tomaten',{spinach:60,tomato:90}],
    ['mit Pilzen und Basilikum',{mushrooms:100,basil:4}],
    ['mit Zucchini und Oliven',{zucchini:95,olives:20}],
    ['mit Paprika und weißen Bohnen',{bellPeppers:65,whiteBeans:65}],
  ]],
];

for (const [group,name,time,flavor,cuisine,asset,base,instruction,variations] of worldSnacks) {
  for (const [index,[topping,ingredients]] of variations.entries()) {
    addExpansionRecipe({
      id:`world-snack-${group}-${index+1}`,title:`${name} ${topping}`,time,kind:'snack',flavor,cuisine,
      asset,sharedPhoto:true,steps:[[instruction,{...base,...ingredients}]],
    });
  }
}
