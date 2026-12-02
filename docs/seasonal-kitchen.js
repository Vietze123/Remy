
// Seasonal menus. Each profile specifies its own produce, protein and seasoning.
// The preparations below use different bases and cooking techniques.
const seasonalMenus = [
  ['Marokko',[['Möhren und Kichererbsen',{carrot:180,chickpeas:140}],['Kürbis und weißen Bohnen',{pumpkin:170,whiteBeans:140}],['Zucchini und roten Linsen',{zucchini:180,lentil:65}],['Paprika und Hähnchen',{paprika:170,chicken:150}],['Tomaten und Kabeljau',{tomato:180,cod:150}]],{cumin:2,sweetPaprika:2,lemon:.3}],
  ['Türkei',[['Spinat und Rinderhack',{spinach:140,groundBeef:140}],['Tomaten und Kichererbsen',{tomato:170,chickpeas:140}],['Paprika und weißen Bohnen',{paprika:160,whiteBeans:140}],['Zucchini und Putenhack',{zucchini:180,turkey:140}],['Möhren und roten Linsen',{carrot:175,lentil:65}]],{mint:5,cumin:2,lemon:.25}],
  ['Portugal',[['Kabeljau und gerösteter Paprika',{cod:155,bellPeppers:140}],['Schweinefilet und Erbsen',{porkTenderloin:145,peas:150}],['Tomaten und Thunfisch',{tomato:180,tuna:120}],['Kürbis und Kichererbsen',{pumpkin:190,chickpeas:135}],['Paprika und schwarzen Bohnen',{paprika:160,blackBeans:140}]],{garlic:1,sweetPaprika:2,olives:20}],
  ['Georgien',[['Kidneybohnen und Rotkohl',{beans:145,redCabbage:140}],['Hähnchen und Spinat',{chicken:145,spinach:135}],['Kürbis und roten Linsen',{pumpkin:170,lentil:65}],['Pilzen und weißen Bohnen',{mushrooms:170,whiteBeans:140}],['Rinderstreifen und Paprika',{beefStrips:140,paprika:170}]],{walnuts:18,garlic:1,dill:5}],
  ['Äthiopien',[['Roten Linsen und Möhren',{lentil:67,carrot:170}],['Kichererbsen und Spinat',{chickpeas:145,spinach:150}],['Kürbis und Kidneybohnen',{pumpkin:175,beans:140}],['Zwiebeln, Tomaten und Rind',{onion:50,tomato:145,beefStrips:145}],['Paprika und Hähnchen',{paprika:165,chicken:145}]],{ginger:6,cumin:2,sweetPaprika:3}],
  ['Thailand',[['Brokkoli und Tofu',{broccoli:160,tofu:145}],['Karotten und Hähnchen',{carrot:160,chicken:150}],['Paprika und Schweinefilet',{paprika:170,porkTenderloin:145}],['Spinat und Lachs',{spinach:150,salmon:145}],['Kürbis und Kichererbsen',{pumpkin:180,chickpeas:140}]],{ginger:7,lime:.5,peanut:17}],
  ['Japan',[['Tofu und Pilzen',{tofu:155,mushrooms:155}],['Lachs und Rotkohl',{salmon:145,redCabbage:155}],['Schwein und Zucchini',{porkTenderloin:150,zucchini:175}],['Brokkoli und Kichererbsen',{broccoli:165,chickpeas:140}],['Pute und Möhren',{turkey:145,carrot:165}]],{miso:12,ginger:5,sesame:8}],
  ['Peru',[['Süßkartoffel und schwarzen Bohnen',{sweetpotato:140,blackBeans:145}],['Mais, Paprika und Kabeljau',{corn:80,paprika:105,cod:145}],['Tomaten und weißen Bohnen',{tomato:175,whiteBeans:145}],['Rotkohl und Schweinehack',{redCabbage:155,groundPork:140}],['Zucchini und Hähnchen',{zucchini:170,chicken:150}]],{lime:.5,cumin:2,sweetPaprika:2}],
  ['Tunesien',[['Tomaten und Linsen',{tomato:185,lentil:65}],['Kichererbsen und gerösteter Paprika',{chickpeas:145,bellPeppers:140}],['Möhren und Pute',{carrot:175,turkey:145}],['Zucchini und Thunfisch',{zucchini:180,tuna:115}],['Kürbis und Rinderhack',{pumpkin:170,groundBeef:140}]],{cumin:2,lemon:.35,garlic:1}],
  ['Schweden',[['Lachs und Erbsen',{salmon:145,peas:155}],['Pilzen und weißen Bohnen',{mushrooms:175,whiteBeans:135}],['Spinat und Kabeljau',{spinach:140,cod:150}],['Möhren und Schweinefilet',{carrot:175,porkTenderloin:140}],['Rotkohl und gemischtem Hack',{redCabbage:155,groundMixed:145}]],{dill:6,mustard:9,lemon:.25}],
];

const seasonalStyles = [
  ['Gefüllte Ofenkartoffel','potato',210,'Die Kartoffel im Ofen weich backen, längs aufschneiden und mit der vorbereiteten Mischung füllen.','remy-family-potato.webp',45],
  ['Knusperbrot','bread',90,'Das Brot toasten und die warme Mischung darauf verteilen.','remy-family-wrap.webp',30],
  ['Polenta-Taler','remyPolenta',65,'Polenta nach Packungsangabe garen, flach verstreichen, etwas abkühlen lassen, in Taler schneiden und in einer beschichteten Pfanne anrösten. Die Mischung dazu servieren.','remy-family-pan.webp',45],
  ['Couscous-Salat','couscous',65,'Couscous nach Packungsangabe quellen und abkühlen lassen. Mit der etwas abgekühlten Mischung vermengen.','remy-family-couscous.webp',35],
  ['Quinoa-Suppe','quinoa',55,'Quinoa nach Packungsangabe garen. Mit der Mischung und 250 ml Wasser pro Portion aufkochen und kurz ziehen lassen.','remy-family-soup.webp',40],
  ['Überbackene Pasta','pasta',70,'Nudeln garen, mit der Mischung in eine Form schichten und mit zerbröseltem Brot bei 200 °C rund 12 Minuten goldbraun backen.','remy-family-pasta.webp',45,{bread:20}],
  ['Reis-Tortilla','tortilla',1,'Vollkornreis nach Packungsangabe garen. Reis und Mischung auf die erwärmte Tortilla geben, Seiten einschlagen und rollen.','remy-family-wrap.webp',40,{rice:45}],
  ['Reisnudelsuppe','noodles',65,'Reisnudeln nach Packungsangabe garen. Die vorbereitete Mischung mit 300 ml Wasser pro Portion aufkochen und über die gegarten Nudeln geben.','remy-family-soup.webp',35],
  ['Ofenfrittata','egg',2,'Eier verquirlen, mit der Mischung in eine kleine ofenfeste Form geben und bei 180 °C backen, bis das Ei vollständig gestockt ist.','remy-family-omelette.webp',40],
  ['Herzhafter Haferbrei','oatsGF',60,'Haferflocken mit Wasser unter Rühren weich kochen. Die Mischung auf den warmen Brei geben.','remy-family-stew.webp',30],
];

INGREDIENTS.remyPolenta = ['Maisgrieß (Polenta)','g','Vorrat'];
expansionNutrition.remyPolenta = [350,8,73,1.6,.3,.5,4,.02];

const seasonalSeasonings = [
  'mit Kreuzkümmel und Zitrone','mit Minze und Zitrone','mit Oliven und Paprika','mit Walnüssen und Dill',
  'mit Ingwer und Paprika','mit Limette und Erdnuss','mit Miso und Sesam','mit Limette und Kreuzkümmel',
  'mit Zitrone und Knoblauch','mit Dill und Senf',
];
const seasonalLabels = seasonalMenus.flatMap(([,profiles])=>profiles.map(([label])=>label.toLowerCase()));
seasonalMenus.forEach(([region,profiles,finish],regionIndex)=>{
  profiles.forEach(([label,mix],profileIndex)=>{
    const repeated = seasonalLabels.filter(other=>other===label.toLowerCase()).length>1;
    const name = label.replace(/^Roten /,'roten ');
    const suffix = repeated ? ' · '+seasonalSeasonings[regionIndex] : '';
    seasonalStyles.forEach(([style,base,amount,last,asset,time,extra={}],styleIndex)=>{
      const protein = freshProteinStep(mix);
      const vegetables = removeIngredients(mix,freshProtein);
      const steps = [];
      if (protein) steps.push(protein);
      if (vegetables.lentil) {
        steps.push(['Rote Linsen abspülen und nach Packungsangabe weich garen.',{lentil:vegetables.lentil}]);
        delete vegetables.lentil;
      }
      const prep=prepVegetables(vegetables);
      const names=ingredientNames(vegetables);
      const fry=names ? `Olivenöl in einer Pfanne erhitzen. ${firstUpper(names)} hineingeben und bei mittlerer Hitze garen. Mit Salz würzen.` : '';
      steps.push([[prep,fry].filter(Boolean).join(' ') || 'Olivenöl erwärmen und leicht salzen.',{...vegetables,oil:7,salt:.45}]);
      const proteinKey=keyOf(mix,freshProtein);
      const proteinText=proteinKey ? (['salmon','cod'].includes(proteinKey)?'Das gebratene Fischfilet dazugeben.':'Das gegarte Fleisch unterheben.') : '';
      const finishText=[seasoningPrep(finish),finishDirections(finish),proteinText,mix.lentil?'Die gegarten Linsen unterheben.':''].filter(Boolean).join(' ');
      steps.push([finishText,finish,['Gegarte Mischung']]);
      steps.push([last,{[base]:amount,...extra},['Gewürzte Mischung']]);
      addExpansionRecipe({id:`remy-season-${regionIndex}-${profileIndex}-${styleIndex}`,title:`${style} mit ${name}${suffix}`,time,kind:'meal',steps,asset,sharedPhoto:true,cuisine:region});
    });
  });
});

const snackPairs = [
  ['Apfel, Walnuss und Zimt',{apple:125,walnuts:12,cinnamon:1}],
  ['Banane und Kakao',{banana:100,cocoa:5}],
  ['Erdbeere und Ahornsirup',{strawberry:120,maple:8}],
  ['Blaubeere und Chia',{blueberries:115,chia:10}],
  ['Dattel und Tahini',{dates:35,tahini:12}],
  ['Apfel und Erdnussmus',{apple:110,peanut:15}],
  ['Banane und Sesam',{banana:105,sesame:9}],
  ['Erdbeere und Minze',{strawberry:120,mint:3}],
  ['Blaubeere, Zitrone und Ahornsirup',{blueberries:110,lemon:.2,maple:8}],
  ['Dattel, Kakao und Walnuss',{dates:35,cocoa:4,walnuts:12}],
  ['Apfel, Ingwer und Ahornsirup',{apple:115,ginger:3,maple:8}],
  ['Banane, Dattel und Zimt',{banana:85,dates:20,cinnamon:1}],
  ['Erdbeere, Limette und Chia',{strawberry:120,lime:.25,chia:8}],
  ['Blaubeere und Erdnussmus',{blueberries:110,peanut:13}],
  ['Apfel, Blaubeere und Tahini',{apple:80,blueberries:60,tahini:10}],
];
const snackStyles = [
  ['Skyrbecher',{skyrLF:140},'Obst klein schneiden und mit den übrigen Zutaten und dem Skyr in ein Glas schichten.','food-skyr-bowl.webp',8],
  ['Joghurtglas',{yogurtLF:135,oatsGF:20},'Haferflocken trocken rösten und abkühlen lassen. Mit Joghurt und den klein geschnittenen Zutaten schichten.','food-apple-yogurt.webp',12],
  ['Reiswaffelbissen',{riceCake:2},'Größere Zutaten klein schneiden und den Belag auf zwei Reiswaffeln verteilen.','remy-snack-choco-rice-cakes.webp',8],
  ['Süßer Toast',{bread:55},'Brot rösten und mit der fein geschnittenen Mischung belegen.','food-pb-banana-toast.webp',10],
  ['Warmes Porridge',{oatsGF:40},'Haferflocken mit Wasser zu Brei kochen. Obst und übrige Zutaten unterrühren.','food-apple-porridge.webp',12],
  ['Schichtdessert',{yogurtLF:120,biscuits:20},'Kekse zerbröseln. Mit Joghurt und der klein geschnittenen Mischung in ein Glas schichten.','remy-snack-berry-biscuit-yogurt.webp',10],
  ['Dünner Pfannkuchen',{egg:1,flour:35},'Ei und Mehl mit einem Schluck Wasser verrühren. In einer beschichteten Pfanne von beiden Seiten vollständig durchbacken und mit den vorbereiteten Zutaten belegen.','food-blueberry-pancakes.webp',18],
  ['Hafer-Crumble',{oatsGF:30,oil:5},'Mischung klein schneiden und in eine Ofenform geben. Haferflocken mit Öl mischen und darüberstreuen. Bei 190 °C etwa 15 Minuten backen.','food-warm-apple-walnut.webp',25],
  ['Süßer Miniwrap',{tortilla:1},'Tortilla trocken erwärmen, mit der klein geschnittenen Mischung belegen, einrollen und in kleine Stücke schneiden.','remy-snack-banana-choco-wrap.webp',10],
  ['Mixer-Shake',{yogurtLF:150},'Alles mit einem kleinen Schluck kaltem Wasser cremig mixen.','food-berry-smoothie.webp',7],
];
snackPairs.forEach(([label,mix],i)=>snackStyles.forEach(([style,base,instruction,asset,time],j)=>{
  const amounts = {...base};
  for (const [id,qty] of Object.entries(mix)) amounts[id] = (amounts[id] ?? 0) + qty;
  const prep = mix.lemon ? 'Die Zitrone auspressen und den Saft für den Belag verwenden. ' : mix.lime ? 'Die Limette auspressen und den Saft für den Belag verwenden. ' : '';
  addExpansionRecipe({id:`remy-new-snack-${i}-${j}`,title:`${style} mit ${label}`,time,kind:'snack',steps:[[prep+instruction,amounts]],asset,sharedPhoto:true,cuisine:'International',flavor:'sweet'});
}));
