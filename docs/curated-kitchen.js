
// Original recipes with their own ingredients and cooking instructions.
const curatedMenus = [
  ['potato-gratin','Kartoffel-Lauch-Gratin mit Gouda','Frankreich',55,'oven',[
    ['Kartoffeln in dünne Scheiben schneiden, Lauch gründlich waschen und in Ringe schneiden.',{potato:300,leek:120}],
    ['Sahne, Milch, gehackten Knoblauch, Muskat und Salz verrühren.',{cream:65,milk:60,garlic:1,nutmeg:.3,salt:.6}],
    ['Alles in eine flache Form schichten, mit Gouda bestreuen und bei 190 °C Ober-/Unterhitze 40–45 Minuten backen, bis die Kartoffeln weich sind.',{gouda:45},['Kartoffeln und Lauch','Sahnemischung']]
  ]],
  ['flammkuchen','Flammkuchen mit Lauch und Speck','Elsass',35,'oven',[
    ['Mehl, Öl, Salz und etwa 45 ml Wasser pro Portion zu einem glatten Teig kneten. Dünn ausrollen.',{flour:95,oil:9,salt:.5},[['Wasser',45,'ml']]],
    ['Lauch waschen und fein schneiden. Den Teig mit Schmand bestreichen und mit Lauch und Speck belegen.',{leek:90,sourCream:65,bacon:40},['Teig']],
    ['Bei 230 °C Ober-/Unterhitze auf einem heißen Blech 12–15 Minuten backen, bis die Ränder knusprig sind und der Speck durchgegart ist.',{},['Belegter Flammkuchen']]
  ]],
  ['lentil-bolognese','Spaghetti mit Linsenbolognese','Italienisch inspiriert',40,'pasta',[
    ['Zwiebel, Möhre und Staudensellerie fein würfeln. In Olivenöl anbraten und Tomatenmark kurz mitrösten.',{onion:45,carrot:70,celeryStalk:50,oil:8,tomatoPaste:15}],
    ['Rote Linsen, Dosentomaten, Oregano, Salz und etwa 130 ml Wasser pro Portion zugeben. Offen köcheln lassen, bis die Linsen weich sind.',{lentil:65,choppedTomatoes:170,driedOregano:1,salt:.5},['Gemüseansatz',['Wasser',130,'ml']]],
    ['Spaghetti nach Packungsangabe kochen, abgießen und mit der Linsensauce servieren.',{whitePasta:75},['Linsenbolognese']]
  ]],
  ['stuffed-cabbage','Weißkohlrouladen mit Pilz-Graupen-Füllung','Mitteleuropa',65,'stew',[
    ['Große Weißkohlblätter ablösen, kurz in kochendem Wasser weich machen und dicke Blattrippen flach schneiden.',{whiteCabbage:200}],
    ['Graupen nach Packungsangabe garen. Champignons und Zwiebel fein hacken, in Öl anbraten und mit den Graupen mischen.',{pearlBarley:70,mushrooms:140,onion:45,oil:9}],
    ['Kohlblätter füllen und aufrollen. Eng in eine Form legen, mit passierten Tomaten und Salz bedecken und bei 190 °C 30 Minuten zugedeckt schmoren.',{passata:180,salt:.65},['Kohlblätter','Pilz-Graupen-Füllung']]
  ]],
  ['okonomiyaki','Okonomiyaki mit Weißkohl und Frühlingszwiebeln','Japanisch inspiriert',25,'pan',[
    ['Kohl und Frühlingszwiebeln fein schneiden. Ei, Mehl und etwa 45 ml Wasser pro Portion glatt rühren, Gemüse unterheben.',{whiteCabbage:155,springOnion:30,egg:1,flour:55},[['Wasser',45,'ml']]],
    ['Den Teig dünn in eine geölte Pfanne geben. Bei mittlerer Hitze von beiden Seiten goldbraun braten und vollständig durchgaren.',{rapeseedOil:8},['Kohlteig']],
    ['Ketchup und Sojasauce verrühren und sparsam über dem Pfannkuchen verteilen.',{tomatoKetchup:16,soy:5},['Gebratener Pfannkuchen']]
  ]],
  ['buckwheat-salad','Buchweizensalat mit Roter Bete, Apfel und Walnüssen','Osteuropäisch inspiriert',30,'salad',[
    ['Buchweizen nach Packungsangabe garen, abgießen und ausdampfen lassen.',{buckwheat:75}],
    ['Rote Bete und Apfel klein schneiden. Walnüsse in einer trockenen Pfanne anrösten und grob hacken.',{beetrootCooked:150,apple:90,walnuts:25}],
    ['Apfelessig, Rapsöl, Senf und eine Prise Salz verrühren. Mit Buchweizen, Apfel, Roter Bete und Nüssen mischen.',{appleVinegar:10,rapeseedOil:9,mildMustard:6,salt:.45},['Buchweizen','Apfel, Rote Bete und Walnüsse']]
  ]],
  ['spaetzle','Käsespätzle mit gebräunten Zwiebeln','Schwaben',30,'pan',[
    ['Zwiebel in feine Ringe schneiden und in Butter bei mittlerer Hitze langsam bräunen.',{onion:95,butter:12}],
    ['Frische Spätzle nach Packungsangabe erhitzen. Mit geriebenem Emmentaler und einem Schluck Kochwasser in einer warmen Pfanne vermengen, bis der Käse schmilzt.',{spaetzleFresh:225,emmental:65}],
    ['Spätzle mit Schnittlauch und den gebräunten Zwiebeln servieren.',{chives:5},['Käsespätzle','Gebräunte Zwiebeln']]
  ]],
  ['sauerkraut-free','Schupfnudeln mit gebratenem Spitzkohl und Räuchertofu','Süddeutschland',30,'pan',[
    ['Räuchertofu würfeln und mit der Hälfte des Rapsöls knusprig braten. Herausnehmen.',{smokedTofu:125,rapeseedOil:5}],
    ['Spitzkohl in Streifen schneiden und in der Pfanne mit dem übrigen Öl braten, bis er weich ist und noch etwas Biss hat.',{pointedCabbage:170,rapeseedOil:5}],
    ['Schupfnudeln nach Packungsangabe anbraten. Kohl, Tofu, Senf und Pfeffer dazugeben und kurz gemeinsam erhitzen.',{schupfnudeln:180,mildMustard:8,pepper:.3},['Gebratener Kohl','Räuchertofu']]
  ]],
  ['socca','Kichererbsenfladen mit Ofenfenchel und Zitronenjoghurt','Südfrankreich',45,'oven',[
    ['Kichererbsenmehl, 100 ml Wasser pro Portion, Olivenöl und Salz glatt rühren. Den Teig ziehen lassen.',{chickpeaFlour:80,oil:7,salt:.6},[['Wasser',100,'ml']]],
    ['Fenchel in dünne Spalten schneiden und mit etwas Öl bei 220 °C ungefähr 25 Minuten rösten.',{fennel:180,oil:6}],
    ['Den Teig dünn in eine heiße, ofenfeste Form gießen und 12–15 Minuten knusprig backen.',{},['Fladenteig']],
    ['Joghurt mit Zitronensaft und Petersilie verrühren. Zusammen mit dem Fenchel zum Fladen servieren.',{yogurt:75,lemon:.3,parsley:6},['Fladen','Ofenfenchel']]
  ]],
  ['summer-rolls','Sommerrollen mit Räuchertofu und Erdnuss-Limetten-Dip','Vietnamesisch inspiriert',30,'wrap',[
    ['Reisnudeln nach Packungsangabe garen und abkühlen lassen. Räuchertofu, Gurke und Möhre in dünne Stifte schneiden.',{noodles:45,smokedTofu:110,cucumber:95,carrot:75}],
    ['Reisblätter einzeln kurz anfeuchten, mit Nudeln, Tofu, Gemüse und Minze füllen und straff einrollen.',{ricePaper:55,mint:5},['Nudeln, Tofu und Gemüse']],
    ['Erdnussmus, Limettensaft und Sojasauce mit etwas Wasser cremig rühren und zum Dippen servieren.',{peanut:22,lime:.4,soy:7},['Sommerrollen']]
  ]],
  ['miso-aubergine','Miso-Aubergine mit Sesamreis und Edamame','Japanisch inspiriert',45,'oven',[
    ['Aubergine halbieren, Schnittflächen einschneiden und mit Rapsöl bei 210 °C rösten, bis das Fruchtfleisch weich ist.',{eggplant:240,rapeseedOil:8}],
    ['Miso mit Ahornsirup und etwas Wasser verrühren. Auf die Aubergine streichen und in den letzten Minuten mitrösten.',{miso:15,maple:8},['Geröstete Aubergine']],
    ['Basmatireis und TK-Edamame separat nach Packungsangabe garen. Mit Sesam bestreuen und zur Aubergine anrichten.',{basmati:65,edamame:105,sesame:8},['Miso-Aubergine']]
  ]],
  ['risotto','Pilzrisotto mit Shiitake, Petersilie und Parmesan','Italien',40,'rice',[
    ['Shiitake in Scheiben schneiden und in etwas Olivenöl braten. Beiseitestellen.',{shiitake:165,oil:7}],
    ['Zwiebel fein würfeln, in Olivenöl anschwitzen und Risottoreis kurz mitrühren. Nach und nach etwa 300 ml heißes Wasser pro Portion unter Rühren zugeben. Mit Salz würzen.',{onion:45,oil:6,risottoRice:85,salt:.65},[['Heißes Wasser',300,'ml']]],
    ['Pilze unter den bissfesten Reis heben. Mit geriebenem Parmesan und gehackter Petersilie servieren.',{parmesan:24,parsley:6},['Gebratene Pilze','Risotto']]
  ]],
  ['rissole','Belugalinsen-Bratlinge mit Rote-Bete-Dip','International',45,'pan',[
    ['Belugalinsen nach Packungsangabe weich kochen und gründlich abtropfen lassen.',{lentilsBeluga:80}],
    ['Linsen mit fein geraspelter Möhre, Ei, Haferflocken und Salz grob zerdrücken. Kleine flache Bratlinge formen und in Öl von beiden Seiten vollständig durchbraten.',{carrot:65,egg:1,oats:30,salt:.55,rapeseedOil:10},['Gegarte Linsen']],
    ['Gegarte Rote Bete mit Magerquark und Zitronensaft pürieren und als Dip zu den Bratlingen reichen.',{beetrootCooked:100,quark:100,lemon:.3},['Gebratene Linsen-Bratlinge']]
  ]],
  ['mochaccino','Warmer Kakao-Haferdrink mit Zimt','International',8,'pan',[
    ['Haferdrink, Kakao, Ahornsirup und Zimt im Topf mit einem Schneebesen verrühren. Erwärmen und schaumig aufschlagen.',{oatDrink:240,cocoa:7,maple:9,cinnamon:.6}]
  ]],
  ['apple-quark','Apfel-Quark-Brot mit gerösteten Haselnüssen','Deutschland',12,'wrap',[
    ['Roggenbrot toasten. Quark mit etwas Zitronensaft cremig rühren und auf dem Brot verteilen.',{ryeBread:65,quark:115,lemon:.2}],
    ['Apfel fein schneiden. Haselnüsse hacken, trocken rösten und zusammen mit den Apfelscheiben auf das Quarkbrot geben.',{apple:85,hazelnuts:13},['Quarkbrot']]
  ]],
];
for (const [slug,title,cuisine,time,family,steps] of curatedMenus) {
  const id='remy-curated-'+slug;
  const kind=['mochaccino','apple-quark'].includes(slug)?'snack':'meal';
  addExpansionRecipe({id,title,cuisine,time,kind,steps,asset:'remy-family-'+family+'.webp',sharedPhoto:true,flavor:kind==='snack'?'sweet':undefined});
  const recipe=RECIPES.at(-1);
  const keys=Object.keys(recipe.ingredients);
  recipe.vegetarian=!keys.some(key=>INGREDIENTS[key][2]==='Fisch & Fleisch' || key==='parmesan');
  recipe.vegan=recipe.vegetarian && !keys.some(key=>['egg','gouda','schupfnudeln','parmesan','quark','cream','milk','sourCream','bacon','spaetzleFresh','emmental','butter','yogurt'].includes(key));
}
