// Ingredients and estimated nutrients are per person. Weights refer to raw ingredients.
const INGREDIENTS={quinoa:['Quinoa','g','Vorrat'],chickpeas:['Kichererbsen (abgetropft)','g','Vorrat'],avocado:['Avocado','Stück','Obst & Gemüse'],cucumber:['Gurke','g','Obst & Gemüse'],tomato:['Tomaten','g','Obst & Gemüse'],spinach:['Babyspinat','g','Obst & Gemüse'],feta:['Feta','g','Kühlregal'],oil:['Olivenöl','ml','Vorrat'],lemon:['Zitrone','Stück','Obst & Gemüse'],salt:['Salz','g','Gewürze'],pepper:['Schwarzer Pfeffer','g','Gewürze'],pasta:['Vollkornnudeln','g','Vorrat'],garlic:['Knoblauch','Zehen','Obst & Gemüse'],passata:['Passierte Tomaten','g','Vorrat'],basil:['Basilikum','g','Obst & Gemüse'],parmesan:['Parmesan','g','Kühlregal'],salmon:['Lachsfilet','g','Fisch & Fleisch'],potato:['Kartoffeln','g','Obst & Gemüse'],broccoli:['Brokkoli','g','Obst & Gemüse'],chicken:['Hähnchenbrust','g','Fisch & Fleisch'],rice:['Vollkornreis','g','Vorrat'],paprika:['Paprika','g','Obst & Gemüse'],yogurt:['Naturjoghurt','g','Kühlregal'],curry:['Currypulver','g','Gewürze'],lentil:['Rote Linsen','g','Vorrat'],coconut:['Kokosmilch','ml','Vorrat'],onion:['Zwiebel','g','Obst & Gemüse'],ginger:['Ingwer','g','Obst & Gemüse'],carrot:['Karotten','g','Obst & Gemüse'],tortilla:['Vollkorn-Tortillas','Stück','Vorrat'],beans:['Kidneybohnen (abgetropft)','g','Vorrat'],corn:['Mais (abgetropft)','g','Vorrat'],tofu:['Naturtofu','g','Kühlregal'],soy:['Sojasauce','ml','Vorrat'],sesame:['Sesam','g','Vorrat'],noodles:['Reisnudeln','g','Vorrat'],sweetpotato:['Süßkartoffeln','g','Obst & Gemüse'],egg:['Eier','Stück','Kühlregal']};
const RECIPES=[
{id:'bowl',title:'Mediterrane Quinoa-Bowl',description:'Buntes Gemüse, cremige Avocado & ein frisches Zitronendressing.',category:'Bowl-Glück',time:25,vegetarian:true,vegan:false,image:'photo-1511690743698-d9d85f2fbf38',nutrients:[628,22,67,29,6.2,8.1,13,1.6],ingredients:{quinoa:70,chickpeas:80,avocado:.5,cucumber:80,tomato:100,spinach:30,feta:35,oil:8,lemon:.25,salt:.5,pepper:.2},steps:['Quinoa gründlich abspülen. Mit der doppelten Menge Wasser aufkochen und etwa 15 Minuten sanft köcheln lassen.','Gurke und Tomaten würfeln, Spinat waschen, Avocado in Scheiben schneiden. Kichererbsen abspülen.','Zitronensaft mit Olivenöl, Salz und Pfeffer verrühren.','Quinoa, Kichererbsen und Gemüse in einer Schüssel anrichten. Feta darüberbröseln und das Dressing verteilen.']},
{id:'pasta',title:'Pasta mit Tomate & Basilikum',description:'Wärmender Feierabendklassiker mit fruchtiger Sauce und Parmesan.',category:'Pasta-Liebe',time:20,vegetarian:false,vegan:false,image:'photo-1473093295043-cdd812d0e601',nutrients:[538,21,78,15,4.5,13,10,1.3],ingredients:{pasta:100,tomato:100,passata:180,garlic:1,oil:10,basil:5,parmesan:20,salt:.5,pepper:.2},steps:['Vollkornnudeln nach Packungsanweisung garen. Etwas Nudelwasser aufheben.','Knoblauch fein hacken, Tomaten halbieren. Den Knoblauch kurz in Olivenöl anschwitzen.','Tomaten und passierte Tomaten dazugeben und 10 Minuten köcheln. Mit Salz und Pfeffer abschmecken.','Nudeln und einen Schluck Nudelwasser unterrühren. Mit Basilikum und Parmesan servieren. Für eine vegetarische Variante Hartkäse mit mikrobiellem Lab verwenden.']},
{id:'salmon',title:'Zitronenlachs vom Blech',description:'Saftiger Lachs trifft knusprige Kartoffeln und grünen Brokkoli.',category:'Aus dem Ofen',time:35,vegetarian:false,vegan:false,image:'photo-1467003909585-2f8a72700288',nutrients:[612,39,47,28,5.4,5,9,1.1],ingredients:{salmon:150,potato:220,broccoli:180,oil:10,lemon:.5,garlic:1,salt:.7,pepper:.2},steps:['Backofen auf 200 °C Ober-/Unterhitze vorheizen. Kartoffeln in kleine Spalten schneiden.','Kartoffeln mit der Hälfte von Öl, Salz und Pfeffer mischen und 15 Minuten backen.','Brokkoli in Röschen teilen. Mit restlichem Öl und gehacktem Knoblauch auf das Blech geben.','Den Lachs mit Zitronensaft würzen und auf das Gemüse legen. Weitere 15–20 Minuten backen, bis der Lachs durchgegart ist (Kerntemperatur 63 °C).']},
{id:'curry',title:'Cremiges Linsen-Kokos-Curry',description:'Ein Löffel Wohlfühlküche mit roten Linsen, Spinat und milden Gewürzen.',category:'Wohlfühlküche',time:25,vegetarian:true,vegan:true,image:'photo-1603894584373-5ac82b2ae398',nutrients:[625,23,82,22,13,10,14,1.2],ingredients:{lentil:75,coconut:80,rice:50,spinach:60,onion:60,passata:120,ginger:8,garlic:1,curry:3,oil:5,salt:.7},steps:['Reis nach Packungsangabe kochen. Linsen in einem Sieb abspülen.','Zwiebel, Knoblauch und Ingwer fein hacken. In Öl anschwitzen und Currypulver kurz mitrösten.','Linsen, passierte Tomaten, Kokosmilch und 150 ml Wasser pro Person hinzugeben. 15–20 Minuten sanft köcheln, bei Bedarf Wasser nachgießen.','Spinat unterheben und zusammenfallen lassen. Salzen und mit dem Reis servieren.']},
{id:'chicken',title:'Hähnchen-Gemüse-Reispfanne',description:'Knackig, würzig und proteinreich. Dein unkompliziertes Alltagsgericht.',category:'Feierabend-Favorit',time:25,vegetarian:false,vegan:false,image:'photo-1547592180-85f173990554',nutrients:[570,45,65,14,2.5,10,8,1.2],ingredients:{chicken:160,rice:75,paprika:120,broccoli:100,onion:40,yogurt:50,oil:8,curry:2,salt:.7,pepper:.2},steps:['Vollkornreis nach Packungsangabe kochen. Gemüse waschen und klein schneiden.','Hähnchen auf einem separaten Brett in Streifen schneiden. Hände und verwendete Utensilien gründlich reinigen.','Öl erhitzen und Hähnchen 6–8 Minuten braten, bis es vollständig durchgegart ist (mindestens 75 °C Kerntemperatur). Gemüse und Curry dazugeben und weitere 7 Minuten braten.','Reis unterheben, salzen und pfeffern. Mit einem Klecks Naturjoghurt servieren.']},
{id:'wrap',title:'Bunte Bohnen-Avocado-Wraps',description:'Frischer Crunch, cremige Füllung und ganz viel Geschmack zum Einrollen.',category:'Fix auf dem Teller',time:15,vegetarian:true,vegan:true,image:'photo-1511690078903-71dc5a49f5e3',nutrients:[644,20,83,25,4.3,11,17,2.1],ingredients:{tortilla:2,beans:100,corn:50,avocado:.5,tomato:100,spinach:30,lemon:.25,salt:.3,pepper:.2},steps:['Kidneybohnen und Mais abspülen und abtropfen lassen. Tomaten klein schneiden, Spinat waschen.','Avocado mit Zitronensaft, Salz und Pfeffer zerdrücken.','Tortillas in einer trockenen Pfanne kurz erwärmen.','Avocadocreme aufstreichen, Bohnen, Mais, Tomaten und Spinat darauf verteilen. Seiten einschlagen und fest aufrollen.']},
{id:'tofu',title:'Sesam-Tofu mit Reisnudeln',description:'Goldbrauner Tofu, knackige Karotten und eine würzige Sesamnote.',category:'Fernweh auf dem Teller',time:25,vegetarian:true,vegan:true,image:'photo-1512621776951-a57141f2eefd',nutrients:[589,29,66,23,3.4,9,8,2.3],ingredients:{tofu:180,noodles:70,carrot:100,broccoli:120,soy:15,sesame:8,oil:8,ginger:6,garlic:1},steps:['Reisnudeln nach Packungsangabe zubereiten. Tofu trocken tupfen und würfeln.','Tofu in heißem Öl 6–8 Minuten rundum goldbraun anbraten.','Karotten in feine Stifte, Brokkoli klein schneiden. Mit gehacktem Ingwer und Knoblauch zum Tofu geben und 6 Minuten braten.','Nudeln und Sojasauce unterheben. Mit Sesam bestreuen und servieren.']},
{id:'sweetpotato',title:'Ofen-Süßkartoffel mit Feta',description:'Außen knusprig, innen weich – mit Kichererbsen und frischem Joghurtdip.',category:'Ofenliebling',time:40,vegetarian:true,vegan:false,image:'photo-1540420773420-3366772f4999',nutrients:[603,24,76,23,8,21,14,1.9],ingredients:{sweetpotato:280,chickpeas:100,feta:50,yogurt:70,spinach:30,oil:8,lemon:.25,salt:.4,pepper:.2},steps:['Ofen auf 200 °C Ober-/Unterhitze vorheizen. Süßkartoffel längs halbieren und die Schnittflächen mit etwas Öl bestreichen.','Mit der Schnittfläche nach unten etwa 30–35 Minuten backen, bis das Innere weich ist.','Kichererbsen abspülen, mit restlichem Öl und Pfeffer mischen und die letzten 15 Minuten mitbacken.','Joghurt mit Zitronensaft und Salz verrühren. Kartoffeln mit Spinat, Kichererbsen, Feta und Dip anrichten.']},
{id:'frittata',title:'Spinat-Feta-Frittata',description:'Die goldene Pfannenglück-Variante mit saftigen Tomaten und Babyspinat.',category:'Pfannenglück',time:20,vegetarian:true,vegan:false,image:'photo-1525351484163-7529414344d8',nutrients:[478,30,16,33,12,9,5,2],ingredients:{egg:3,spinach:100,tomato:150,feta:50,onion:40,oil:5,salt:.3,pepper:.2},steps:['Zwiebel fein würfeln, Tomaten halbieren und Spinat waschen. Eier in einer Schüssel verquirlen.','Öl in einer beschichteten Pfanne erhitzen. Zwiebel anschwitzen, Tomaten und Spinat hinzugeben.','Eier salzen, pfeffern und darübergeben. Feta darüberbröseln.','Mit Deckel bei niedriger Hitze etwa 10–12 Minuten stocken lassen, bis die Eier vollständig durchgegart sind.']}
];
// Each step lists new ingredients and any components from earlier steps.
// A numeric value is the fraction of the recipe quantity used in that step.
const COOK_GROUPS = {
  bowl: [
    ['quinoa', ['Wasser', 140, 'ml']],
    ['cucumber', 'tomato', 'spinach', 'avocado', 'chickpeas'],
    ['lemon', 'oil', 'salt', 'pepper'],
    [['Gekochte Quinoa'], ['Vorbereitete Kichererbsen und Gemüse'], 'feta', ['Zitronendressing']],
  ],
  pasta: [
    ['pasta', ['Kochwasser', 'Nach Packungsangabe']],
    ['garlic', 'tomato', 'oil'],
    [['Vorbereitete Tomaten'], 'passata', 'salt', 'pepper'],
    [['Gekochte Nudeln'], ['Aufgefangenes Nudelwasser', '1 Schluck'], ['Tomatensauce'], 'basil', 'parmesan'],
  ],
  salmon: [
    ['potato'],
    [['Kartoffelspalten'], ['oil', .5], ['salt', .5], ['pepper', .5]],
    ['broccoli', ['oil', .5], 'garlic'],
    ['salmon', 'lemon', ['salt', .5], ['pepper', .5], ['Gemüse auf dem Blech']],
  ],
  curry: [
    ['rice', ['Kochwasser', 'Nach Packungsangabe'], 'lentil'],
    ['onion', 'garlic', 'ginger', 'oil', 'curry'],
    [['Abgespülte Linsen'], 'passata', 'coconut', ['Wasser', 150, 'ml'], ['Angeschwitzte Gewürze und Zwiebeln']],
    ['spinach', 'salt', ['Gekochter Reis'], ['Linsen-Curry']],
  ],
  chicken: [
    ['rice', ['Kochwasser', 'Nach Packungsangabe'], 'paprika', 'broccoli', 'onion'],
    ['chicken'],
    ['oil', ['Hähnchenstreifen'], ['Vorbereitetes Gemüse'], 'curry'],
    [['Gekochter Reis'], ['Hähnchen-Gemüse-Pfanne'], 'salt', 'pepper', 'yogurt'],
  ],
  wrap: [
    ['beans', 'corn', 'tomato', 'spinach'],
    ['avocado', 'lemon', 'salt', 'pepper'],
    ['tortilla'],
    [['Warme Tortillas'], ['Avocadocreme'], ['Vorbereitete Bohnen, Mais, Tomaten und Spinat']],
  ],
  tofu: [
    ['noodles', ['Kochwasser', 'Nach Packungsangabe'], 'tofu'],
    ['oil', ['Tofuwürfel']],
    ['carrot', 'broccoli', 'ginger', 'garlic', ['Gebratener Tofu']],
    [['Gegarte Reisnudeln'], ['Tofu-Gemüse-Pfanne'], 'soy', 'sesame'],
  ],
  sweetpotato: [
    ['sweetpotato', ['oil', .5]],
    [['Vorbereitete Süßkartoffel']],
    ['chickpeas', ['oil', .5], 'pepper'],
    ['yogurt', 'lemon', 'salt', ['Gebackene Süßkartoffel und Kichererbsen'], 'spinach', 'feta'],
  ],
  frittata: [
    ['onion', 'tomato', 'spinach', 'egg'],
    ['oil', ['Vorbereitete Zwiebel, Tomaten und Spinat']],
    [['Verquirlte Eier'], ['Angeschwitztes Gemüse'], 'salt', 'pepper', 'feta'],
    [],
  ],
};

// Clarify the split quantities also in the other recipe views.
RECIPES.find(recipe => recipe.id === 'salmon').steps[3] = 'Den Lachs mit Zitronensaft, dem restlichen Salz und Pfeffer würzen und auf das Gemüse legen. Weitere 15–20 Minuten backen, bis der Lachs durchgegart ist (Kerntemperatur 63 °C).';
RECIPES.find(recipe => recipe.id === 'sweetpotato').steps[0] = 'Ofen auf 200 °C Ober-/Unterhitze vorheizen. Süßkartoffel längs halbieren und die Schnittflächen mit der Hälfte des Öls bestreichen.';

const NUTRIENTS=[['Energie','kcal',2000],['Eiweiß','g',50],['Kohlenhydrate','g',260],['Fett','g',70],['davon gesättigte Fettsäuren','g',20],['davon Zucker','g',90],['Ballaststoffe','g',null],['Salz','g',6]];
function photo(recipe, width = 1000) {
  if (recipe.asset) return globalThis.remyPhotoData?.[recipe.asset] || recipe.asset;
  return `https://images.unsplash.com/${recipe.image}?auto=format&fit=crop&w=${width}&q=85`;
}
