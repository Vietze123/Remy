// Amounts and nutrition estimates are per portion. Water is omitted from shopping.
Object.assign(INGREDIENTS, {
  skyrLF: ['Laktosefreier Skyr', 'g', 'Kühlregal'],
  yogurtLF: ['Laktosefreier Naturjoghurt', 'g', 'Kühlregal'],
  oatsGF: ['Glutenfrei gekennzeichnete Haferflocken', 'g', 'Vorrat'],
  blueberries: ['Heidelbeeren', 'g', 'Obst & Gemüse'],
  apple: ['Apfel', 'g', 'Obst & Gemüse'],
  banana: ['Banane', 'g', 'Obst & Gemüse'],
  walnuts: ['Walnüsse', 'g', 'Vorrat'],
  peanut: ['Erdnussmus', 'g', 'Vorrat'],
  hummus: ['Hummus', 'g', 'Kühlregal'],
  bread: ['Vollkornbrot', 'g', 'Brot & Backwaren'],
  cottage: ['Hüttenkäse', 'g', 'Kühlregal'],
  whiteBeans: ['Weiße Bohnen (abgetropft)', 'g', 'Vorrat'],
  blackBeans: ['Schwarze Bohnen (abgetropft)', 'g', 'Vorrat'],
  tahini: ['Tahin (Sesammus)', 'g', 'Vorrat'],
  cod: ['Kabeljaufilet', 'g', 'Fisch & Fleisch'],
  greenBeans: ['Grüne Bohnen', 'g', 'Obst & Gemüse'],
  turkey: ['Putenhackfleisch', 'g', 'Fisch & Fleisch'],
  mushrooms: ['Champignons', 'g', 'Obst & Gemüse'],
  cinnamon: ['Zimt', 'g', 'Gewürze'],
  riceCake: ['Reiswaffeln', 'Stück', 'Vorrat'],
  strawberry: ['Erdbeeren', 'g', 'Obst & Gemüse'],
  radish: ['Radieschen', 'g', 'Obst & Gemüse'],
  cocoa: ['Backkakao, ungesüßt', 'g', 'Vorrat'],
});

const newRecipes = [
  ['chicken-tray', 'Hähnchen & Süßkartoffeln vom Blech', 'Hähnchenbrust, knusprige Süßkartoffeln und gerösteter Brokkoli.', 35, 'meal', false, false, [547,47,43,17,3,9,10,1.1], [
    ['Ofen auf 210 °C Ober-/Unterhitze vorheizen. Süßkartoffel würfeln, mit der Hälfte des Öls mischen und 12 Minuten backen.', {sweetpotato:230,oil:5}],
    ['Brokkoli in Röschen teilen. Hähnchen separat vorbereiten, mit restlichem Öl, gehacktem Knoblauch und Salz würzen.', {broccoli:140,chicken:170,oil:5,garlic:1,salt:.6}],
    ['Hähnchen und Brokkoli zum Blech geben und etwa 18–22 Minuten weiterbacken, bis das Hähnchen durchgegart ist (mindestens 75 °C Kerntemperatur).', {}, ['Vorbereitetes Hähnchen und Brokkoli', 'Vorgegarte Süßkartoffel']],
  ]],
  ['quinoa-pepper', 'Quinoa mit gerösteten Kichererbsen', 'Rote Paprika und Kichererbsen aus dem Ofen mit Zitrone.', 30, 'meal', true, true, [564,22,74,17,2,9,15,1.1], [
    ['Quinoa abspülen und in der doppelten Menge Wasser nach Packungsangabe garen.', {quinoa:75}],
    ['Paprika würfeln. Mit Kichererbsen, Öl, Salz und Currypulver mischen. Bei 210 °C Ober-/Unterhitze 20 Minuten rösten.', {paprika:150,chickpeas:130,oil:8,salt:.6,curry:2}],
    ['Gegarte Quinoa und Ofengemüse mischen. Mit Zitronensaft abschmecken.', {lemon:.25}, ['Gegarte Quinoa', 'Geröstete Paprika und Kichererbsen']],
  ]],
  ['salmon-rice', 'Lachs mit Vollkornreis und Gurke', 'Saftiger Lachs, Reis und frische Gurke mit Zitrone.', 30, 'meal', false, false, [626,36,59,24,4,3,5,.9], [
    ['Vollkornreis nach Packungsangabe garen.', {rice:75}],
    ['Lachs salzen und in Öl bei mittlerer Hitze von beiden Seiten braten, bis er durchgegart ist (63 °C Kerntemperatur).', {salmon:150,salt:.5,oil:5}],
    ['Gurke fein hobeln und mit Zitronensaft mischen. Mit Reis und Lachs anrichten.', {cucumber:150,lemon:.25}, ['Vollkornreis', 'Gebratener Lachs']],
  ]],
  ['sesame-tray', 'Sesamtofu mit Ofenkartoffeln', 'Knuspriger Tofu mit roten Paprikastücken und Kartoffeln.', 40, 'meal', true, true, [624,34,52,29,4,9,11,1.0], [
    ['Kartoffeln in Spalten schneiden, in der Hälfte des Öls wenden und bei 210 °C Ober-/Unterhitze 18 Minuten backen.', {potato:260,oil:6}],
    ['Tofu trocken tupfen und würfeln. Paprika schneiden und beides mit restlichem Öl, Sesam und Salz mischen.', {tofu:200,paprika:140,oil:6,sesame:8,salt:.6}],
    ['Alles auf dem Blech verteilen und weitere 18–20 Minuten backen. Mit Zitronensaft servieren.', {lemon:.25}, ['Kartoffelspalten', 'Tofu-Paprika-Mischung']],
  ]],
  ['spinach-omelette', 'Omelett mit Spinat und Tomaten', 'Ein schnelles Omelett mit warmen Tomaten und Babyspinat.', 15, 'meal', true, false, [298,23,8,19,5,5,3,1.1], [
    ['Tomaten halbieren und Spinat waschen. Gemüse mit der Hälfte des Öls kurz anbraten.', {tomato:150,spinach:70,oil:3}],
    ['Eier mit einer Prise Salz verquirlen. Restliches Öl und Eimasse in die Pfanne geben.', {egg:3,salt:.4,oil:3}],
    ['Gemüse verteilen. Zugedeckt bei kleiner Hitze stocken lassen, bis das Ei vollständig durchgegart ist.', {}, ['Tomaten und Spinat', 'Omelett in der Pfanne']],
  ]],
  ['lentil-soup', 'Rote Linsensuppe mit Karotte', 'Eine würzige Suppe aus roten Linsen und passierten Tomaten.', 30, 'meal', true, true, [429,25,52,10,1.6,14,14,1.0], [
    ['Zwiebel und Karotte klein schneiden und in Öl anschwitzen. Currypulver kurz mitrösten.', {onion:50,carrot:130,oil:8,curry:2}],
    ['Linsen abspülen. Mit Tomaten und 300 ml Wasser pro Person dazugeben und etwa 18 Minuten sanft köcheln.', {lentil:85,passata:180}, [['Wasser',300,'ml'], 'Angeschwitztes Gemüse']],
    ['Nach Wunsch teilweise pürieren, mit Salz und Zitronensaft abschmecken.', {salt:.6,lemon:.25}, ['Gekochte Linsensuppe']],
  ]],
  ['bean-rice', 'Reis-Bowl mit Bohnen und Avocado', 'Vollkornreis, Kidneybohnen und Mais mit cremiger Avocado.', 25, 'meal', true, true, [631,19,79,23,3.5,7,17,1.2], [
    ['Reis nach Packungsangabe kochen.', {rice:65}],
    ['Bohnen und Mais abspülen. Mit gewürfelten Tomaten in Öl kurz erwärmen und salzen.', {beans:140,corn:60,tomato:100,oil:5,salt:.5}],
    ['Avocado schneiden und mit Zitronensaft beträufeln. Mit Reis und Bohnen anrichten.', {avocado:.5,lemon:.25}, ['Gekochter Reis', 'Bohnen-Mais-Mischung']],
  ]],
  ['chickpea-pasta', 'Tomatenpasta mit Kichererbsen', 'Vollkornnudeln mit Tomate, Kichererbsen und Babyspinat.', 25, 'meal', true, true, [612,25,89,14,2,12,19,1.4], [
    ['Vollkornnudeln nach Packungsangabe kochen.', {pasta:90}],
    ['Gehackten Knoblauch in Öl anschwitzen. Passierte Tomaten und Kichererbsen dazugeben und 10 Minuten köcheln.', {garlic:1,oil:8,passata:190,chickpeas:120}],
    ['Spinat in die Sauce geben und zusammenfallen lassen. Salzen und mit den Nudeln vermengen.', {spinach:75,salt:.5}, ['Gekochte Nudeln', 'Tomaten-Kichererbsen-Sauce']],
  ]],
  ['skyr-bowl', 'Skyr mit Heidelbeeren und Hafer', 'Eine schnelle Zwischenmahlzeit mit viel Eiweiß.', 5, 'snack', true, false, [284,27,35,3,.6,15,6,.2], [
    ['Skyr in eine Schale geben. Heidelbeeren waschen und darauf verteilen.', {skyrLF:200,blueberries:100}],
    ['Die glutenfrei gekennzeichneten Haferflocken darüberstreuen.', {oatsGF:30}, ['Skyr mit Heidelbeeren']],
  ]],
  ['apple-peanut', 'Apfelspalten mit Erdnussmus', 'Knackiger Apfel zum Dippen.', 5, 'snack', true, true, [207,5,22,10,2,19,5,.1], [
    ['Apfel waschen, entkernen und in Spalten schneiden. Erdnussmus als Dip dazu servieren.', {apple:170,peanut:20}],
  ]],
  ['eggs-carrots', 'Eier mit Karottensticks', 'Ein herzhafter Snack, der sich gut vorbereiten lässt.', 12, 'snack', true, false, [198,14,8,11,3.4,5,3,.5], [
    ['Eier etwa 9–10 Minuten hart kochen, abschrecken und schälen.', {egg:2}],
    ['Karotte waschen, in Stifte schneiden und zu den Eiern servieren.', {carrot:120}, ['Hart gekochte Eier']],
  ]],
  ['hummus-sticks', 'Gemüsesticks mit Hummus', 'Gurke und Karotte zum Dippen.', 5, 'snack', true, true, [217,7,18,11,1.6,8,7,.9], [
    ['Gurke und Karotte waschen, in Stifte schneiden und mit Hummus servieren.', {cucumber:120,carrot:100,hummus:80}],
  ]],
  ['banana-walnuts', 'Banane mit Walnüssen', 'Schnell eingepackt für unterwegs.', 2, 'snack', true, true, [238,4,25,13,1.3,17,4,0], [
    ['Banane schälen und mit den abgewogenen Walnüssen servieren.', {banana:120,walnuts:20}],
  ]],
  ['cottage-toast', 'Vollkornbrot mit Hüttenkäse', 'Herzhafter Snack mit saftigen Tomaten.', 5, 'snack', true, false, [279,20,34,5,2.4,6,6,1.4], [
    ['Brot nach Wunsch toasten und mit Hüttenkäse bestreichen.', {bread:80,cottage:100}],
    ['Tomaten würfeln und auf dem Brot verteilen.', {tomato:100}, ['Vollkornbrot mit Hüttenkäse']],
  ]],
  ['berry-smoothie', 'Heidelbeer-Bananen-Smoothie', 'Fruchtiger Smoothie auf laktosefreiem Joghurt.', 5, 'snack', true, false, [250,9,41,5,2.7,33,5,.2], [
    ['Heidelbeeren waschen und Banane schälen. Beide mit dem Joghurt fein mixen. Nach Bedarf einen Schuss Wasser ergänzen.', {blueberries:100,banana:100,yogurtLF:180}],
  ]],
  ['apple-porridge', 'Apfelporridge mit Walnüssen', 'Warmer Haferbrei mit frischem Apfel.', 10, 'snack', true, true, [337,8,41,14,1.5,17,8,0], [
    ['Haferflocken in 200 ml Wasser pro Person unter Rühren etwa 5 Minuten köcheln lassen.', {oatsGF:45}, [['Wasser',200,'ml']]],
    ['Apfel würfeln und Walnüsse hacken. Beides über den Haferbrei geben.', {apple:150,walnuts:15}, ['Haferbrei']],
  ]],
  ['tomato-beans', 'Tomaten-Bohnen-Salat', 'Weiße Bohnen, frische Tomaten und Basilikum.', 10, 'meal', true, true, [457,22,48,13,2,10,17,1.3], [
    ['Bohnen abspülen und abtropfen lassen. Tomaten würfeln, Basilikum fein schneiden.', {whiteBeans:260,tomato:180,basil:8}],
    ['Olivenöl, Zitronensaft und Salz verrühren. Mit Bohnen, Tomaten und Basilikum mischen.', {oil:12,lemon:.25,salt:.4}, ['Bohnen, Tomaten und Basilikum']],
  ]],
  ['carrot-tahini', 'Ofenkarotten mit Kichererbsen und Tahin', 'Geröstete Karotten mit Kichererbsen und Zitronen-Sesam-Sauce.', 35, 'meal', true, true, [524,20,52,23,3.1,17,17,1.3], [
    ['Ofen auf 210 °C Ober-/Unterhitze vorheizen. Karotten in Stifte schneiden. Kichererbsen abtropfen lassen.', {carrot:230,chickpeas:180}],
    ['Mit Olivenöl, Curry und Salz mischen. Auf dem Blech 25 Minuten rösten und einmal wenden.', {oil:9,curry:2,salt:.5}, ['Karotten und Kichererbsen']],
    ['Tahin und Zitronensaft mit etwas Wasser cremig rühren und zum Ofengemüse geben.', {tahini:22,lemon:.3}, ['Geröstetes Gemüse']],
  ]],
  ['lentil-dal', 'Rotes Linsen-Dal mit Reis', 'Rote Linsen mit Ingwer, Kokosmilch und Vollkornreis.', 30, 'meal', true, true, [657,27,85,20,12,9,14,1.1], [
    ['Vollkornreis nach Packungsangabe kochen. Linsen in einem Sieb abspülen.', {rice:55,lentil:85}],
    ['Zwiebel und Ingwer hacken und in Öl anschwitzen. Currypulver kurz mitrösten.', {onion:50,ginger:8,oil:5,curry:3}],
    ['Linsen, passierte Tomaten, Kokosmilch und 160 ml Wasser pro Person zugeben. Rund 18 Minuten sanft köcheln lassen, salzen und mit Reis servieren.', {passata:130,coconut:70,salt:.6}, [['Wasser',160,'ml'],'Abgespülte Linsen', 'Gekochter Reis', 'Gewürzbasis']],
  ]],
  ['broccoli-potato', 'Ofenkartoffel mit Brokkoli und Feta', 'Eine große Ofenkartoffel, gefüllt mit Brokkoli und Feta.', 55, 'meal', true, false, [512,22,56,20,9,7,11,2], [
    ['Kartoffel einstechen, mit Öl einreiben und bei 210 °C Ober-/Unterhitze 45–55 Minuten backen, bis sie weich ist.', {potato:290,oil:8}],
    ['Brokkoli in kleine Röschen teilen und in wenig Wasser 5–7 Minuten bissfest garen.', {broccoli:200}],
    ['Kartoffel aufschneiden, etwas Innenleben mit Joghurt und Salz zerdrücken. Brokkoli einfüllen und Feta darüberbröseln.', {yogurt:90,salt:.3,feta:55}, ['Ofenkartoffel', 'Gegarter Brokkoli']],
  ]],
  ['blackbean-quinoa', 'Quinoa mit schwarzen Bohnen und Mais', 'Eine sättigende Bowl mit Avocado und Zitronendressing.', 25, 'meal', true, true, [646,22,75,24,3.4,5,19,.9], [
    ['Quinoa abspülen und nach Packungsangabe in Wasser garen.', {quinoa:65}],
    ['Bohnen und Mais abspülen. Avocado würfeln und mit Quinoa, Bohnen und Mais anrichten.', {blackBeans:155,corn:60,avocado:.5}, ['Gegarte Quinoa']],
    ['Zitrone auspressen, mit Öl und Salz mischen und über die Bowl geben.', {lemon:.3,oil:7,salt:.5}, ['Quinoa-Bowl']],
  ]],
  ['tomato-feta-rice', 'Tomatenreis mit gebackenem Feta', 'Würziger Vollkornreis mit gebackenen Tomaten und Feta.', 35, 'meal', true, false, [581,21,63,25,10,9,7,2.2], [
    ['Vollkornreis nach Packungsangabe garen.', {rice:75}],
    ['Tomaten halbieren, mit gehacktem Knoblauch und Öl in eine Form geben. Feta darauflegen und bei 205 °C 20–25 Minuten backen.', {tomato:250,garlic:1,oil:9,feta:80}],
    ['Tomaten leicht zerdrücken und mit dem Reis mischen. Feta darüberbröseln, abschmecken und mit Basilikum servieren.', {salt:.2,basil:6}, ['Gegarter Reis', 'Gebackene Tomaten und Feta']],
  ]],
  ['sweetpotato-stew', 'Süßkartoffel-Linsen-Eintopf', 'Ein Eintopf mit roten Linsen, Süßkartoffeln und Spinat.', 35, 'meal', true, true, [547,26,78,10,1.6,18,19,1.1], [
    ['Zwiebel und Süßkartoffel würfeln. Zwiebel in Öl anschwitzen und Curry kurz mitrösten.', {onion:65,sweetpotato:210,oil:8,curry:3}],
    ['Süßkartoffel, abgespülte Linsen, Tomaten und 300 ml Wasser pro Person zugeben und rund 20 Minuten köcheln lassen.', {lentil:75,passata:150}, [['Wasser',300,'ml'],'Süßkartoffelwürfel', 'Zwiebel und Gewürze']],
    ['Spinat unterrühren, kurz zusammenfallen lassen und salzen.', {spinach:80,salt:.6}, ['Gekochter Eintopf']],
  ]],
  ['cod-potatoes', 'Kabeljau mit Kartoffeln und grünen Bohnen', 'Zitronenkabeljau aus dem Ofen mit Kartoffeln und grünen Bohnen.', 40, 'meal', false, false, [468,38,45,14,2,6,10,1.2], [
    ['Kartoffeln in Spalten schneiden und mit der Hälfte des Öls bei 210 °C Ober-/Unterhitze 22 Minuten backen.', {potato:260,oil:6}],
    ['Bohnen putzen und in kochendem Wasser mindestens 10 Minuten vollständig garen.', {greenBeans:190}],
    ['Kabeljau mit Zitrone, restlichem Öl und Salz würzen. Zu den Kartoffeln geben und etwa 12–15 Minuten bis 63 °C Kerntemperatur garen. Mit den Bohnen servieren.', {cod:175,lemon:.3,oil:6,salt:.6}, ['Vorgegarte Kartoffeln', 'Gegarte Bohnen']],
  ]],
  ['chicken-pepper-rice', 'Hähnchenreis mit Paprika', 'Paprika, Hähnchen und Vollkornreis aus der Pfanne.', 30, 'meal', false, false, [592,47,63,17,3,11,9,1.2], [
    ['Reis nach Packungsangabe garen. Paprika und Zwiebel schneiden.', {rice:75,paprika:170,onion:55}],
    ['Hähnchen auf separatem Brett würfeln. In Öl braten, bis es vollständig durchgegart ist (mindestens 75 °C Kerntemperatur).', {chicken:175,oil:10}],
    ['Paprika und Zwiebel mit Curry und Salz zum Hähnchen geben und etwa 6 Minuten braten. Reis untermischen.', {curry:3,salt:.6}, ['Vorbereitetes Gemüse', 'Gegartes Hähnchen', 'Gegarter Reis']],
  ]],
  ['tofu-broccoli-quinoa', 'Quinoa-Pfanne mit Tofu und Brokkoli', 'Goldbrauner Tofu, Quinoa und Zitronenbrokkoli.', 25, 'meal', true, true, [654,40,47,29,4,4,11,1.1], [
    ['Quinoa abspülen und nach Packungsangabe garen. Brokkoli in Röschen teilen.', {quinoa:70,broccoli:180}],
    ['Tofu trocken tupfen, würfeln und in Öl rundum braten. Brokkoli und gehackten Knoblauch dazugeben und mit einem Schluck Wasser etwa 6 Minuten garen.', {tofu:200,oil:10,garlic:1}, ['Brokkoliröschen']],
    ['Quinoa unterheben. Mit Zitrone, Sesam und Salz abschmecken.', {lemon:.25,sesame:8,salt:.6}, ['Gegarte Quinoa', 'Tofu und Brokkoli']],
  ]],
  ['salmon-carrot', 'Lachs auf Ofenkarotten', 'Ofenlachs mit Zitronensaft, Karotten und Kartoffeln.', 40, 'meal', false, false, [606,37,47,28,5,14,12,1.1], [
    ['Karotten und Kartoffeln klein schneiden. Mit der Hälfte des Öls mischen und bei 205 °C 23 Minuten backen.', {carrot:210,potato:190,oil:5}],
    ['Lachs mit restlichem Öl, Zitronensaft und Salz würzen. Auf das Gemüse legen und weitere 12–17 Minuten bis 63 °C Kerntemperatur garen.', {salmon:160,oil:5,lemon:.3,salt:.6}, ['Vorgegarte Karotten und Kartoffeln']],
  ]],
  ['turkey-pasta', 'Vollkornpasta mit Puten-Tomatensauce', 'Eine kräftige Tomatensauce mit Putenhack und Basilikum.', 30, 'meal', false, false, [676,45,68,21,5,11,11,1.5], [
    ['Vollkornnudeln nach Packungsangabe kochen.', {pasta:90}],
    ['Zwiebel und Knoblauch hacken, in Öl anschwitzen. Putenhack dazugeben und krümelig braten, bis es vollständig durchgegart ist.', {onion:55,garlic:1,oil:8,turkey:160}],
    ['Passierte Tomaten und Salz zugeben. 10 Minuten köcheln lassen. Mit Nudeln und Basilikum servieren.', {passata:200,salt:.6,basil:5}, ['Gegartes Putenhack', 'Gekochte Nudeln']],
  ]],
  ['mushroom-spinach-rice', 'Pilzreis mit Spinat und weißen Bohnen', 'Eine herzhafte Reispfanne mit gebratenen Champignons.', 30, 'meal', true, true, [568,22,74,14,2,5,15,1.1], [
    ['Vollkornreis nach Packungsangabe kochen. Pilze putzen und in Scheiben schneiden.', {rice:70,mushrooms:210}],
    ['Zwiebel hacken, mit den Pilzen in Öl kräftig anbraten. Bohnen abspülen und mit Spinat zugeben.', {onion:60,oil:10,whiteBeans:150,spinach:70}, ['Champignonscheiben']],
    ['Den Reis untermischen, kurz erwärmen und salzen.', {salt:.6}, ['Gekochter Reis', 'Pilz-Spinat-Mischung']],
  ]],
  ['lemon-chickpea-pasta', 'Zitronenpasta mit Kichererbsen und Spinat', 'Vollkornpasta mit Kichererbsen und frischer Zitrone.', 20, 'meal', true, true, [641,27,86,17,2.6,6,19,1.4], [
    ['Nudeln kochen. Etwas Nudelwasser beim Abgießen auffangen.', {pasta:95}],
    ['Knoblauch in Öl anbraten. Abgetropfte Kichererbsen und Spinat zugeben und etwa 4 Minuten garen.', {garlic:1,oil:12,chickpeas:155,spinach:85}],
    ['Nudeln mit etwas Kochwasser unterheben und mit Zitrone und Salz abschmecken.', {lemon:.3,salt:.5}, ['Gekochte Nudeln', 'Nudelwasser', 'Kichererbsen und Spinat']],
  ]],
  ['pepper-shakshuka', 'Paprika-Tomaten-Shakshuka', 'Eier in einer würzigen Sauce aus Paprika und Tomaten.', 30, 'meal', true, false, [442,25,28,24,6,18,9,1.4], [
    ['Paprika und Zwiebel würfeln. In Öl 7 Minuten anbraten.', {paprika:190,onion:65,oil:8}],
    ['Passierte Tomaten, Curry und Salz hinzufügen und 10 Minuten einkochen lassen.', {passata:230,curry:2,salt:.5}, ['Gebratene Paprika und Zwiebel']],
    ['Mulden in die Sauce drücken, Eier hineinschlagen. Zugedeckt bei kleiner Hitze garen, bis die Eier vollständig gestockt sind.', {egg:3}, ['Tomaten-Paprika-Sauce']],
  ]],
  ['whitebean-potato-soup', 'Kartoffelsuppe mit weißen Bohnen und Spinat', 'Eine cremige Suppe mit weißen Bohnen und Babyspinat.', 35, 'meal', true, true, [493,24,63,12,1.8,8,19,1.5], [
    ['Zwiebel und Kartoffeln würfeln. Zwiebel in Öl anschwitzen.', {onion:55,potato:220,oil:9}],
    ['Kartoffeln, abgespülte Bohnen und 350 ml Wasser pro Person dazugeben und rund 20 Minuten sanft köcheln.', {whiteBeans:200}, [['Wasser',350,'ml'],'Kartoffelwürfel', 'Angeschwitzte Zwiebel']],
    ['Etwa die Hälfte der Suppe pürieren. Spinat unterheben und salzen.', {spinach:80,salt:.7}, ['Gekochte Kartoffel-Bohnen-Suppe']],
  ]],
  ['apple-yogurt', 'Apfel-Zimt-Joghurt', 'Laktosefreier Naturjoghurt mit frischen Apfelwürfeln.', 5, 'snack', true, false, [197,8,24,7,4.2,23,4,.2], [
    ['Apfel entkernen und in Würfel schneiden. Mit Joghurt und Zimt servieren.', {apple:145,yogurtLF:190,cinnamon:1}],
  ]],
  ['cottage-blueberry', 'Hüttenkäse mit Beeren und Walnüssen', 'Cremiger Hüttenkäse mit Heidelbeeren und gehackten Nüssen.', 5, 'snack', true, false, [286,21,13,15,3.8,10,4,1], [
    ['Beeren waschen und Walnüsse hacken. Beides über den Hüttenkäse geben.', {cottage:165,blueberries:90,walnuts:15}],
  ]],
  ['banana-oats', 'Bananenporridge mit Erdnussmus', 'Warmer Hafer mit Banane und einem Klecks Erdnussmus.', 10, 'snack', true, true, [358,11,45,13,2.6,15,8,.1], [
    ['Haferflocken mit 200 ml Wasser pro Person 5 Minuten köcheln lassen.', {oatsGF:45}, [['Wasser',200,'ml']]],
    ['Banane schneiden und mit Erdnussmus auf den Haferbrei geben.', {banana:110,peanut:18}, ['Haferbrei']],
  ]],
  ['avocado-tomato-toast', 'Avocado-Toast mit Tomaten', 'Geröstetes Vollkornbrot, Avocado und Tomate.', 8, 'snack', true, true, [328,9,32,16,2.5,5,10,1], [
    ['Brot toasten. Avocado mit Zitronensaft und Salz zerdrücken.', {bread:75,avocado:.5,lemon:.2,salt:.2}],
    ['Tomate in Scheiben schneiden. Das Brot mit Avocado bestreichen und mit Tomate belegen.', {tomato:100}, ['Getoastetes Brot', 'Avocadocreme']],
  ]],
  ['yogurt-veggie-dip', 'Gemüsesticks mit Zitronenjoghurt', 'Karotten und Gurke mit einem laktosefreien Dip.', 8, 'snack', true, false, [169,8,17,6,3.5,15,4,.4], [
    ['Karotte und Gurke waschen und in Stifte schneiden.', {carrot:125,cucumber:140}],
    ['Joghurt mit Zitronensaft und Salz verrühren und als Dip servieren.', {yogurtLF:160,lemon:.25,salt:.2}, ['Gemüsesticks']],
  ]],
  ['banana-skyr', 'Bananen-Skyr mit Erdnussmus', 'Laktosefreier Skyr mit Banane und Erdnussmus.', 5, 'snack', true, false, [324,28,33,8,1.8,23,4,.3], [
    ['Skyr in eine Schale geben. Banane in Scheiben schneiden und mit Erdnussmus darauf verteilen.', {skyrLF:220,banana:120,peanut:15}],
  ]],
  ['egg-avocado-toast', 'Vollkornbrot mit Ei und Avocado', 'Hart gekochte Eier auf geröstetem Brot mit Avocado.', 12, 'snack', true, false, [422,20,28,24,5,3,8,1.3], [
    ['Eier 9–10 Minuten hart kochen, abschrecken, schälen und in Scheiben schneiden.', {egg:2}],
    ['Brot toasten. Avocado mit Zitrone zerdrücken, aufstreichen und mit Ei belegen.', {bread:65,avocado:.5,lemon:.2}, ['Hart gekochte Eier']],
  ]],
  ['overnight-apple-oats', 'Overnight Oats mit Apfel', 'Hafer und laktosefreier Joghurt, am Vorabend vorbereitet.', 8, 'snack', true, false, [338,13,46,10,4,23,7,.2], [
    ['Haferflocken, Joghurt und Zimt verrühren. Abdecken und über Nacht im Kühlschrank quellen lassen.', {oatsGF:45,yogurtLF:170,cinnamon:1}],
    ['Apfel würfeln und morgens auf den eingeweichten Hafer geben.', {apple:135}, ['Eingeweichte Haferflocken']],
  ], 480],
  ['hummus-rice-cakes', 'Reiswaffeln mit Hummus und Paprika', 'Knusprige Reiswaffeln mit Paprikastreifen.', 5, 'snack', true, true, [231,8,26,10,1.5,7,6,.8], [
    ['Paprika waschen und in Streifen schneiden. Reiswaffeln mit Hummus bestreichen und belegen.', {riceCake:3,hummus:70,paprika:100}],
  ]],
  ['strawberry-smoothie', 'Erdbeer-Joghurt-Smoothie', 'Erdbeeren, Banane und laktosefreier Naturjoghurt.', 5, 'snack', true, false, [262,10,38,7,4,32,5,.2], [
    ['Erdbeeren waschen und putzen. Banane schälen. Obst mit Joghurt fein mixen.', {strawberry:170,banana:85,yogurtLF:200}],
  ]],
  ['warm-apple-walnut', 'Warmer Zimtapfel mit Walnüssen', 'Weiche Apfelspalten mit einer Handvoll Walnüssen.', 12, 'snack', true, true, [232,4,24,13,1.3,22,6,0], [
    ['Apfel in Spalten schneiden. Zugedeckt mit Zimt und einem Schluck Wasser etwa 7 Minuten dünsten.', {apple:210,cinnamon:1}],
    ['Walnüsse hacken und über die warmen Apfelspalten streuen.', {walnuts:19}, ['Gedünsteter Apfel']],
  ]],
  ['pb-banana-toast', 'Bananentoast mit Erdnussmus', 'Vollkornbrot mit Erdnussmus und Bananenscheiben.', 5, 'snack', true, true, [362,12,46,13,2.5,14,8,.8], [
    ['Vollkornbrot toasten und mit Erdnussmus bestreichen. Banane in Scheiben schneiden und darauflegen.', {bread:75,peanut:22,banana:85}],
  ]],
  ['roasted-chickpea-snack', 'Knusprige Kichererbsen', 'Geröstete Kichererbsen zum Knabbern.', 30, 'snack', true, true, [258,10,27,11,1.6,4,9,.8], [
    ['Kichererbsen abspülen, gründlich trocken tupfen und mit Öl und Curry vermengen.', {chickpeas:160,oil:7,curry:2}],
    ['Bei 210 °C Ober-/Unterhitze etwa 25 Minuten rösten, einmal wenden und anschließend salzen.', {salt:.3}, ['Gewürzte Kichererbsen']],
  ]],
  ['radish-cottage', 'Hüttenkäse mit Gurke und Radieschen', 'Frischer, herzhafter Snack mit knackigem Gemüse.', 8, 'snack', true, false, [205,23,9,8,4,6,3,1.3], [
    ['Gurke und Radieschen waschen und klein schneiden. Unter den Hüttenkäse mischen und mit Pfeffer abschmecken.', {cucumber:130,radish:100,cottage:180,pepper:.2}],
  ]],
  ['chocolate-skyr', 'Schoko-Skyr mit Banane', 'Laktosefreier Skyr mit Kakao und reifer Banane.', 5, 'snack', true, false, [244,26,28,3,1.3,23,5,.3], [
    ['Banane zerdrücken. Skyr und Kakao glatt rühren und mit der Banane vermengen.', {banana:110,skyrLF:210,cocoa:9}],
  ]],
  ['blueberry-pancakes', 'Haferpfannkuchen mit Heidelbeeren', 'Kleine Pfannkuchen aus Hafer, Banane und Ei.', 20, 'snack', true, false, [336,12,44,12,2.5,18,7,.3], [
    ['Banane zerdrücken, mit Ei und fein gemahlenen Haferflocken vermischen. 5 Minuten stehen lassen.', {banana:95,egg:1,oatsGF:35}],
    ['In Öl kleine Pfannkuchen bei mittlerer Hitze auf beiden Seiten vollständig durchbacken. Mit Heidelbeeren servieren.', {oil:6,blueberries:70}, ['Pfannkuchenteig']],
  ]],
];

for (const [id,title,description,time,kind,vegetarian,vegan,nutrients,steps,waitMinutes=0] of newRecipes) {
  const ingredients = {};
  for (const [, quantities] of steps) {
    for (const [ingredient, amount] of Object.entries(quantities)) {
      ingredients[ingredient] = (ingredients[ingredient] || 0) + amount;
    }
  }
  COOK_GROUPS[id] = steps.map(([, quantities, prepared = []]) => [
    ...Object.entries(quantities).map(([key, amount]) => [key, amount / ingredients[key]]),
    ...prepared.map(component => typeof component === 'string' ? [component] : component),
  ]);
  RECIPES.push({id,title,description,time,totalTime:time+waitMinutes,kind,vegetarian,vegan,nutrients,ingredients,
    steps: steps.map(([instruction]) => instruction), asset: `food-${id}.webp`});
}
