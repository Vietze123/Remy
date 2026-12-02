// A shared illustration is shown only when the pictured dish and its main ingredients match.
const reviewedDishPhotos = {
  bowl:1, pasta:2, salmon:3, curry:4, chicken:5, wrap:6, tofu:7, sweetpotato:8, frittata:16,
  'egg-avocado-toast':10, 'remy-hausmann-3':11, 'remy-hausmann-8':12,
  'remy-hausmann-6':13, 'remy-curated-flammkuchen':14, 'remy-hausmann-16':15,
};

function reviewedSharedPhoto(recipe) {
  const has=(...keys)=>keys.some(key=>Object.hasOwn(recipe.ingredients,key));
  const title=recipe.title.toLowerCase();
  const includes=pattern=>pattern.test(title);
  const animal=has('chicken','chickenLeg','turkey','turkeyBreast','salmon','cod','tuna','tunaOil','groundBeef','groundMixed',
    'groundPork','beefStrips','porkTenderloin','porkCutlet','shrimp','beefSteak','smokedSalmon','bacon','hamCooked');
  const cheese=has('feta','parmesan','cheddar','gouda','mozzarella','emmental','cottage');
  switch(recipe.asset) {
    case 'remy-family-wrap.webp': return includes(/wrap|tortilla/) && has('tortilla') && has('paprika','carrot') && !animal && !cheese;
    case 'remy-family-pan.webp': return includes(/pfanne/) && has('whiteBeans') && has('paprika') && !animal && !cheese && !has('egg','remyPolenta','tofu');
    case 'remy-family-soup.webp': return includes(/suppe/) && has('carrot') && has('spinach','broccoli') && !animal && !has('noodles','egg');
    case 'remy-family-potato.webp': return includes(/kartoffelpfanne|bratkartoffel/) && has('potato') && has('paprika','zucchini') && !animal && !cheese && !has('egg');
    case 'remy-family-stew.webp': return includes(/eintopf/) && has('passata','tomato') && has('beans','lentil','chickpeas') && !animal;
    case 'remy-family-pasta.webp': return includes(/pasta/) && !includes(/überbacken|auflauf/) && has('pasta') && has('passata','tomato') && !animal && !cheese;
    case 'remy-family-couscous.webp': return includes(/couscous/) && has('couscous') && has('paprika','bellPeppers') && !animal && !cheese;
    case 'remy-family-rice.webp': return includes(/reispfanne/) && has('rice') && has('paprika','carrot') && !animal && !cheese && !has('egg');
    case 'remy-family-omelette.webp': return includes(/omelett/) && has('egg') && has('tomato') && !animal;
    case 'remy-family-noodles.webp': return includes(/reisnudelpfanne|reisnudeln/) && !includes(/suppe/) && has('noodles','carrot') && !animal && !has('egg');
    case 'remy-family-quinoa.webp': return includes(/quinoa/) && has('quinoa') && has('tomato','paprika') && has('feta') && !animal;
    case 'remy-family-salad.webp': return includes(/salat/) && has('tomato') && has('chickpeas','beans') && !animal && !cheese;
    case 'remy-variation-1.webp': return includes(/blech|ofen/) && has('chicken');
    case 'remy-variation-2.webp': return includes(/blech|ofen/) && has('salmon');
    case 'remy-variation-3.webp': return includes(/blech|ofen/) && has('chickpeas') && !animal;
    case 'remy-variation-4.webp': return includes(/blech|ofen/) && has('porkTenderloin');
    case 'remy-variation-5.webp': return includes(/wrap|tortilla/) && has('chicken');
    case 'remy-variation-6.webp': return includes(/wrap|tortilla/) && has('blackBeans') && !animal;
    case 'remy-variation-7.webp': return includes(/reisnudel/) && !includes(/suppe/) && has('tofu','smokedTofu');
    case 'remy-variation-8.webp': return includes(/reisnudel/) && !includes(/suppe/) && has('beefStrips');
    case 'remy-variation-9.webp': return includes(/suppe/) && has('whiteBeans') && has('tomato','passata','choppedTomatoes') && !animal;
    case 'remy-variation-11.webp': return includes(/suppe/) && has('chicken') && has('carrot');
    case 'remy-variation-12.webp': return includes(/eintopf/) && has('lentil','lentilsGreen','lentilsBeluga') && has('carrot') && !animal;
    case 'remy-variation-14.webp': return includes(/pasta/) && has('mushrooms') && has('spinach','spinachFrozen') && !animal;
    case 'remy-variation-15.webp': return includes(/pfanne|bratkartoffel/) && has('potato') && has('paprika','zucchini') && !animal && !cheese;
    case 'remy-variation-16.webp': return includes(/reispfanne|hähnchenreis/) && has('chicken');
    case 'remy-variation-17.webp': return includes(/couscous/) && has('chickpeas') && !animal;
    case 'remy-variation-18.webp': return includes(/couscous/) && has('chicken') && has('carrot');
    case 'remy-variation-21.webp': return includes(/omelett/) && has('spinach','spinachFrozen') && !animal;
    case 'remy-variation-22.webp': return includes(/omelett/) && has('mushrooms') && !animal;
    case 'remy-variation-23.webp': return includes(/frittata/) && has('paprika','bellPeppers') && !animal;
    case 'remy-variation-25.webp': return includes(/porridge|haferbrei/) && has('strawberry');
    case 'remy-variation-26.webp': return includes(/porridge|haferbrei/) && has('blueberries');
    case 'remy-variation-28.webp': return includes(/shake|smoothie/) && has('banana') && has('cocoa');
    case 'remy-variation-29.webp': return includes(/joghurtglas|schichtdessert/) && has('strawberry');
    case 'remy-variation-30.webp': return includes(/joghurtglas|schichtdessert/) && has('blueberries');
    case 'remy-variation-31.webp': return includes(/crumble/) && has('apple');
    case 'food-quinoa-pepper.webp': return includes(/quinoa/) && has('chickpeas') && has('paprika') && !animal;
    case 'food-sesame-tray.webp': return includes(/blech|ofen/) && has('tofu') && has('potato') && has('paprika');
    case 'food-skyr-bowl.webp': return includes(/skyr/) && has('blueberries') && has('oatsGF','oats');
    case 'food-berry-smoothie.webp': return includes(/shake|smoothie/) && has('blueberries') && has('banana');
    case 'food-apple-porridge.webp': return includes(/porridge|haferbrei/) && has('apple') && has('walnuts');
    case 'food-banana-oats.webp': return includes(/porridge|haferbrei/) && has('banana') && has('peanut');
    case 'food-warm-apple-walnut.webp': return includes(/warm|apfel/) && !includes(/crumble|toast/) && has('apple') && has('walnuts');
    case 'food-apple-yogurt.webp': return includes(/joghurt/) && has('apple') && !has('strawberry','blueberries','cocoa');
    case 'remy-snack-choco-rice-cakes.webp': return includes(/reiswaffel/) && has('darkChoc') && has('peanut');
    case 'food-pb-banana-toast.webp': return includes(/toast/) && has('banana') && has('peanut') && !has('cocoa');
    case 'remy-snack-berry-biscuit-yogurt.webp': return includes(/schichtdessert/) && has('biscuits') && has('strawberry','blueberries');
    case 'food-blueberry-pancakes.webp': return includes(/pfannkuchen/) && !includes(/dünn/) && has('blueberries');
    case 'remy-snack-banana-choco-wrap.webp': return includes(/wrap/) && has('banana') && has('darkChoc');
    case 'remy-snack-cheese-toast.webp': return includes(/toast/) && has('cheddar','mozzarella') && !has('tomato');
    case 'remy-snack-quesadilla.webp': return includes(/quesadilla/) && has('cheddar');
    case 'remy-snack-tortilla-pizza.webp': return includes(/pizza/) && has('mozzarella') && has('passata','tomato');
    case 'food-hummus-sticks.webp': return includes(/sticks/) && has('hummus') && has('carrot','cucumber');
    case 'remy-snack-cucumber-hummus-bites.webp': return includes(/gurken/) && has('hummus','cucumber');
    case 'remy-snack-paprika-chickpeas.webp': return has('chickpeas') && has('sweetPaprika') && includes(/geröstet/);
    case 'remy-snack-paprika-popcorn.webp': return has('popcorn') && has('sweetPaprika');
    case 'remy-snack-cinnamon-apple-cup.webp': return has('apple') && has('cinnamon') && includes(/kompott/);
    case 'remy-snack-cocoa-oat-balls.webp': return has('oatsGF','oats') && has('cocoa') && includes(/bällchen/);
    default: return false;
  }
}

for(const recipe of RECIPES) {
  const specific=reviewedDishPhotos[recipe.id];
  if(specific) {
    recipe.asset='remy-reviewed-'+specific+'.webp';
    recipe.sharedPhoto=false;
    delete recipe.image;
  }
  recipe.hasMatchingPhoto=Boolean(recipe.asset && (!recipe.sharedPhoto || reviewedSharedPhoto(recipe)));
}

function recipePhotoImage(recipe,{width=800,className='',decorative=false,lazy=false,draggable=true}={}) {
  if(recipe.hasMatchingPhoto===false || recipe.asset==='remy.webp') return '';
  const src=photo(recipe,width);
  return `<img${className?' class="'+className+'"':''} src="${src}" alt="${decorative?'':'Serviervorschlag für '+recipe.title}"${lazy?' loading="lazy" decoding="async"':''}${draggable?'':' draggable="false"'}>`;
}

// Short menu notes use the actual preparation and ingredients shown in the recipe.
const cardCopy = {
  "bowl": "Quinoa, Gurke und Kichererbsen kommen mit Feta und Avocado in eine Schüssel. Dazu gibt es ein Zitronendressing.",
  "pasta": "Die Tomatensauce köchelt, während die Vollkornnudeln garen. Basilikum und Parmesan kommen zum Schluss dazu.",
  "salmon": "Kartoffeln, Brokkoli und Lachs garen nacheinander auf demselben Blech. Zitrone und Knoblauch würzen das Gemüse und den Fisch.",
  "curry": "Rote Linsen köcheln in Kokosmilch und Tomaten. Den Spinat rührst du erst am Ende unter. Dazu gibt es Reis.",
  "chicken": "Hähnchenbrust, Paprika und Brokkoli kommen mit dem gegarten Reis in die Pfanne. Dazu gibt es einen Klecks Naturjoghurt.",
  "wrap": "Kidneybohnen, Mais und Tomaten werden mit Avocado und Spinat in Vollkornfladen gerollt.",
  "tofu": "Tofuwürfel werden gebraten und mit Reisnudeln, Karotten und Brokkoli in Sojasauce geschwenkt.",
  "sweetpotato": "Die gebackene Süßkartoffel wird mit Kichererbsen, Spinat und Feta gefüllt. Dazu gibt es Joghurt.",
  "frittata": "Spinat, Zwiebeln und Tomaten werden kurz angebraten. Eier und zerbröselter Feta kommen dazu und stocken in der Pfanne.",
  "egg-avocado-toast": "Auf das geröstete Vollkornbrot kommen zerdrückte Avocado und Scheiben vom hart gekochten Ei.",
  "remy-curated-potato-gratin": "Dünne Kartoffelscheiben und Lauch backen in einer Sauce aus Milch und Sahne. Gouda bildet die Kruste.",
  "remy-curated-flammkuchen": "Der dünne Teig wird ohne Hefe angesetzt und mit Schmand, Lauch und Speck auf einem heißen Blech gebacken.",
  "remy-curated-lentil-bolognese": "Rote Linsen kochen mit Möhre, Sellerie und Dosentomaten zu einer dicken Sauce für die Spaghetti.",
  "remy-curated-stuffed-cabbage": "Weiche Kohlblätter werden mit Pilzen und gegarten Graupen gefüllt und zugedeckt in Tomatensauce geschmort.",
  "remy-curated-okonomiyaki": "Fein geschnittener Kohl und Frühlingszwiebeln machen den Pfannkuchen saftig. Ketchup und Sojasauce ergeben das Topping.",
  "remy-curated-buckwheat-salad": "Gekochter Buchweizen mischt sich mit Roter Bete und Apfel. Geröstete Walnüsse geben dem Salat Biss.",
  "remy-curated-spaetzle": "Der geriebene Emmentaler schmilzt in den warmen Spätzle. Gebräunte Zwiebeln und Schnittlauch kommen obendrauf.",
  "remy-curated-sauerkraut-free": "Der Spitzkohl bleibt beim Braten etwas bissfest. Räuchertofu und Schupfnudeln kommen am Ende mit einem Löffel Senf dazu.",
  "remy-curated-socca": "Der dünne Kichererbsenteig wird im Ofen gebacken. Dazu gibt es gerösteten Fenchel und Joghurt mit Zitrone.",
  "remy-curated-summer-rolls": "Reisblätter halten die kalte Füllung aus Räuchertofu, Gemüse, Minze und Nudeln zusammen. Zum Dippen gibt es Erdnussmus mit Limette.",
  "remy-curated-miso-aubergine": "Die Auberginenhälften werden im Ofen weich geröstet und gegen Ende mit Miso bestrichen. Dazu gibt es Sesamreis und Edamame.",
  "remy-curated-risotto": "Shiitake werden separat angebraten und erst zum Schluss unter den Reis gehoben. Parmesan und Petersilie machen das Risotto fertig.",
  "remy-curated-rissole": "Die Belugalinsen werden mit Möhre und Haferflocken zu Bratlingen geformt. Dazu gibt es einen Dip aus Roter Bete und Quark.",
  "remy-curated-mochaccino": "Haferdrink und ungesüßter Kakao werden im Topf warm aufgeschlagen. Ahornsirup und Zimt würzen den Trinkkakao.",
  "remy-curated-apple-quark": "Geröstetes Roggenbrot mit Zitronenquark, Apfelscheiben und gehackten Haselnüssen.",
  "remy-hausmann-1": "Die Klopse ziehen im Wasser gar. Kapern und ein Spritzer Zitrone geben der hellen Sauce ihren Geschmack.",
  "remy-hausmann-2": "Hart gekochte Eier und Salzkartoffeln werden mit einer milden, selbst gerührten Senfsauce serviert.",
  "remy-hausmann-3": "Berglinsen mit Möhren und Zwiebeln bekommen am Ende einen Schuss Apfelessig. Dazu gibt es frische Spätzle.",
  "remy-hausmann-4": "Der Hefeteig wird mit angebratenen Champignons, Lauch und Gouda gefüllt. Zum warmen Handbrot gibt es Schmand.",
  "remy-hausmann-5": "Geriebene Kartoffeln, Zwiebeln und Speck backen zusammen in einer Form. Apfelmus aus der Pfanne ist die Beilage.",
  "remy-hausmann-6": "Paprikahälften werden mit Reis und angebratenem Rinderhack gefüllt und in Tomatensauce mit Gouda überbacken.",
  "remy-hausmann-7": "Kartoffeln und Möhren geben der Suppe Körper. Ein Teil der Erbsen wird für eine dickere Konsistenz zerdrückt.",
  "remy-hausmann-8": "Hähnchen, Möhren und Erbsen kommen in eine helle Sauce mit Zitrone. Den Reis kochst du separat.",
  "remy-hausmann-9": "Das Rind schmort mit Zwiebel und Möhre. Rotkohl mit Apfel und Kartoffelstampf werden separat dazu gekocht.",
  "remy-hausmann-10": "Spargel, Erbsen und Möhren kommen mit Garnelen in eine helle Sauce. Petersilie wird erst beim Servieren darübergestreut.",
  "remy-hausmann-11": "Geriebene Kartoffeln werden in der Pfanne zu kleinen Puffern gebraten. Die Äpfel dünsten mit Zimt zum Kompott.",
  "remy-hausmann-12": "Die vorgegarten Bohnen werden mit Speck und Zwiebel in der Pfanne geschwenkt. Dazu gibt es Salzkartoffeln.",
  "remy-hausmann-13": "Gegarter Hering, Rote Bete und Apfel werden kalt mit Kartoffeln, Gewürzgurken und Joghurtdressing gemischt.",
  "remy-hausmann-14": "Die Frikadellen braten in der Pfanne. Der Wirsing dünstet separat und wird mit Sahne und Muskat abgeschmeckt.",
  "remy-hausmann-15": "Senf, Gewürzgurken und Speck werden ins Rind eingerollt. Die Sauce entsteht beim Schmoren mit Möhre und Tomatenmark.",
  "remy-hausmann-16": "Der Reis gart langsam in Milch. Die Pflaumen werden mit Zimt in einer zweiten Pfanne weich geschmort.",
  "remy-hausmann-21": "Vorgegarte Kartoffeln werden mit Rindfleisch und Zwiebeln knusprig gebraten. Zum Schluss kommt ein Spiegelei darauf.",
  "remy-hausmann-22": "Weißkohl und Zwiebeln bräunen langsam in Butter, bevor die gekochten Nudeln in die Pfanne kommen.",
  "remy-hausmann-23": "Kartoffelwürfel schmoren mit reichlich Zwiebeln, Paprikapulver und Tomatenmark. Ein wenig Apfelessig rundet das Gulasch ab.",
  "remy-hausmann-24": "Aus Brot und gut ausgedrücktem Spinat werden Knödel geformt. Braune Butter und geriebener Emmentaler kommen erst beim Servieren dazu.",
  "remy-hausmann-25": "Die dünnen Pfannkuchen werden aufgerollt und in Streifen geschnitten. Sie kommen mit Schnittlauch in die heiße Gemüsebrühe.",
  "remy-hausmann-26": "Aufgeschlagenes Eiweiß macht den Schmarrn locker. Er wird in der Pfanne zerteilt und mit warmen Zwetschgen gegessen.",
  "remy-hausmann-28": "Die Quarkknödel ziehen im Wasser und werden anschließend in Butterbröseln gewendet. Dazu gibt es eingekochte Erdbeeren.",
  "remy-hausmann-29": "Der dünn ausgezogene Teig wird mit Äpfeln, Rosinen und Haselnüssen gefüllt, aufgerollt und im Ofen gebacken.",
  "remy-hausmann-31": "Die Zwiebeln werden kräftig gebräunt und schmoren dann mit Paprika und Rindfleisch zu einer dicken Sauce.",
  "remy-hausmann-36": "Auf geröstetem Roggenbrot liegen Kochschinken und Spiegeleier. Gewürzgurken und Schnittlauch kommen dazu.",
  "remy-hausmann-38": "Die Maultaschen werden in Scheiben gebraten. Das verquirlte Ei stockt direkt mit den Zwiebeln in der Pfanne.",
  "remy-hausmann-52": "Spitzkohlspalten rösten im Ofen, bis die Ränder Farbe bekommen. Senf kommt erst am Schluss in den Kartoffelstampf.",
  "remy-hausmann-54": "Die Schupfnudeln werden goldbraun gebraten und mit Kürbiswürfeln in Haselnussbutter geschwenkt.",
  "remy-hausmann-57": "Pastinake und Zwiebel werden weich gekocht und mit Sojacreme püriert. Geröstete Kürbiskerne kommen obenauf.",
  "remy-hausmann-17": "Kohlrabi und Kartoffeln garen getrennt. Die Petersiliensauce wird aus Butter, Mehl und Milch gerührt.",
  "remy-hausmann-18": "Krümelig gebratenes Rinderhack und Lauch köcheln mit Kartoffelwürfeln. Frischkäse wird ganz zum Schluss eingerührt.",
  "remy-hausmann-19": "Der gegarte Grünkohl kommt unter die gestampften Kartoffeln. Röstzwiebeln, Speck und Senf würzen den Stampf.",
  "remy-hausmann-20": "Die Maultaschen liegen auf einer Sauce aus Tomaten und gedünstetem Lauch. Im Ofen schmilzt Gouda darüber.",
  "remy-hausmann-27": "Das Schweineschnitzel wird in Bröseln gewendet und knusprig ausgebacken. Dazu gibt es warm marinierten Erdäpfelsalat.",
  "remy-hausmann-30": "Hähnchenstreifen mit knuspriger Panade, dazu fein gehobelte Gurke mit Joghurt, Essig und Dill.",
  "remy-hausmann-32": "Die Nockerl werden erst gekocht und dann in Butter mit Ei geschwenkt. Feldsalat gibt es dazu.",
  "remy-hausmann-33": "Gekochte Kartoffeln und Nudeln braten mit Schinken und viel Zwiebel in einer Pfanne. Paprikapulver würzt das Gericht.",
  "remy-hausmann-34": "Die Zwiebeln werden in Mehl gewendet und separat gebräunt. Aus dem Bratensatz vom Rind entsteht die Senfsauce.",
  "remy-hausmann-35": "Maisgrieß wird in Milch gekocht und mit Ei in der Pfanne gebraten. Dazu kommen kurz eingekochte Heidelbeeren.",
  "remy-hausmann-37": "Gekochte Nudeln und Erbsen kommen mit Schinken und Zwiebeln in die Pfanne. Ein Schuss Sahne bindet die Mischung.",
  "remy-hausmann-39": "Dünn geschnittene Kartoffeln garen zuerst unter dem Deckel. Anschließend werden sie mit Zwiebeln knusprig gebraten und mit Spiegelei serviert.",
  "remy-hausmann-40": "Die Apfelspalten kommen auf mit Senf bestrichenes Roggenbrot. Im Ofen schmilzt der Gouda über dem Apfel.",
  "remy-hausmann-41": "Champignons und Zwiebeln werden gebraten, dann kocht die Sahne mit den Pilzen ein. Das Ragout kommt mit Petersilie auf geröstetes Brot.",
  "remy-hausmann-42": "Kochschinken, Gurken und fein gehobelte Radieschen ziehen kurz in einem Essig-Öl-Dressing. Dazu gibt es Brot.",
  "remy-hausmann-43": "Kohlrabi, Möhre und Apfel werden grob geraspelt und mit Zitronensaft angemacht. Hüttenkäse und Sonnenblumenkerne kommen dazu.",
  "remy-hausmann-44": "Das Rührei kommt frisch aus der Pfanne auf Vollkornbrot. Räucherlachs und Dill werden erst beim Anrichten ergänzt.",
  "remy-hausmann-45": "Pak Choi, Paprikastücke und Räuchertofu rösten zusammen mit Sesam auf einem Blech.",
  "remy-hausmann-46": "Gedünsteter Lauch stockt mit einem Teig aus Eiern, Mehl und Milch direkt in der zugedeckten Pfanne. Emmentaler schmilzt darauf.",
  "remy-hausmann-47": "Weiße Bohnen werden mit Tomatenwürfeln und Zwiebel kurz erwärmt. Senf, Essig und Schnittlauch kommen zum Schluss dazu.",
  "remy-hausmann-48": "Birnenspalten, Gouda und gehackte Walnüsse werden auf Roggenbrot überbacken.",
  "remy-hausmann-49": "Goldbraun gebratene Schupfnudeln und gegarte Erbsen bekommen einen kühlen Dip aus Quark, Zitrone und Schnittlauch.",
  "remy-hausmann-50": "Geriebener Apfel kommt in den Haferteig. Zu den kleinen Pfannkuchen gibt es Quark mit Zimt.",
  "remy-hausmann-51": "Brotknödel mit Petersilie ziehen im Wasser. Das Ragout aus Austernpilzen und Champignons wird in der Pfanne mit Sahne eingekocht.",
  "remy-hausmann-53": "Gekochte Belugalinsen, Rote Bete und Rucola werden mit Essig und Öl gemischt. Zitronenquark kommt beim Anrichten dazu.",
  "remy-hausmann-55": "Grob geriebene Kartoffeln werden zu flachen Rösti gebraten. Der Dip besteht aus Quark, Kohlrabi, Gurke und Schnittlauch.",
  "remy-hausmann-56": "Vorgegarte Selleriescheiben bekommen eine knusprige Panade. Dazu gibt es Kartoffelsalat mit Radieschen.",
  "remy-hausmann-58": "Die Graupen garen separat und werden mit gebratenem Wirsing und Apfel gemischt. Senf kommt erst am Schluss in die Pfanne.",
  "remy-hausmann-59": "Die Kohlrabihälften werden vorgegart und ausgehöhlt. Im Ofen backen sie mit einer Füllung aus Spinat und Ricotta unter Emmentaler.",
  "remy-hausmann-60": "Gegarte Hirse wird mit Milch, Quark, Ei und Zimt vermengt. Birnenspalten und Haselnüsse backen obenauf."
};

const seasonalCardNotes = [
  filling => `Die weich gebackene Kartoffel wird aufgeschnitten und mit ${filling} gefüllt.`,
  filling => `Das Brot wird geröstet und mit einer warmen Mischung aus ${filling} belegt.`,
  filling => `Die Polenta wird in Taler geschnitten und in der Pfanne angeröstet. Dazu wird eine Mischung mit ${filling} serviert.`,
  filling => `Der Couscous quillt zuerst und wird dann mit ${filling} als Salat gemischt.`,
  filling => `Die gegarte Quinoa kommt mit ${filling} in die Suppe und zieht kurz in der Brühe.`,
  filling => `Die Nudeln werden mit ${filling} in eine Form geschichtet. Brotbrösel sorgen für eine Kruste.`,
  filling => `Ein warmer Fladen wird mit Vollkornreis und einer Füllung mit ${filling} belegt und fest eingerollt.`,
  filling => `Die Reisnudeln werden separat gegart. Beim Servieren kommt die heiße Suppe mit ${filling} darüber.`,
  filling => `Verquirlte Eier und eine Mischung aus ${filling} stocken zusammen im Ofen.`,
  filling => `Der Haferbrei wird mit Wasser gekocht und bekommt ein warmes Topping aus ${filling}.`,
];

const snackCardNotes = [
  filling => `Für den Becher wird Skyr mit ${filling} geschichtet.`,
  filling => `Geröstete Haferflocken kommen mit Joghurt und ${filling} ins Glas.`,
  filling => `Die Reiswaffeln bleiben der knusprige Boden für den Belag aus ${filling}.`,
  filling => `Das Brot wird geröstet und anschließend mit ${filling} belegt.`,
  filling => `Die Haferflocken köcheln in Wasser. Zum Schluss wird die Mischung mit ${filling} untergerührt.`,
  filling => `Joghurt und zerbröselte Kekse werden mit ${filling} im Glas geschichtet.`,
  filling => `Ein dünner Pfannkuchen aus Ei und Mehl, belegt mit ${filling}.`,
  filling => `Eine Mischung aus ${filling} backt unter einer Schicht aus Haferflocken.`,
  filling => `Der erwärmte Fladen wird mit ${filling} gefüllt, eingerollt und in kleine Stücke geschnitten.`,
  filling => `Joghurt wird mit ${filling} und einem Schluck Wasser gemixt.`,
];

const familyCardNotes = {
  pasta: filling => `Die Nudeln garen separat und werden zum Schluss mit ${filling} vermengt.`,
  rice: filling => `Der gegarte Reis kommt mit ${filling} in die Pfanne.`,
  quinoa: filling => `Quinoa bildet die Basis für die Mischung mit ${filling}.`,
  potato: filling => `Vorgekochte Kartoffeln werden in der Pfanne gebräunt. Dazu gibt es eine Mischung mit ${filling}.`,
  soup: filling => `Eine Suppe mit ${filling}, die heiß aus dem Topf serviert wird.`,
  stew: filling => `Ein Eintopf mit ${filling}. Das Gemüse köchelt, bis es weich ist.`,
  oven: filling => `Für dieses Blechgericht gibt es ${filling}.`,
  wrap: filling => `Die warmen Fladen werden mit ${filling} belegt und zusammengerollt.`,
  salad: filling => `Beim Anrichten kommen die vorbereiteten Zutaten zusammen. So entsteht ein Salat mit ${filling}.`,
  noodles: filling => `Die Reisnudeln werden gegart und mit ${filling} in der Pfanne geschwenkt.`,
  omelette: filling => `Verquirlte Eier stocken in der Pfanne. Die Füllung mit ${filling} kommt dazu.`,
  pan: filling => `Für die Pfanne wird eine Mischung mit ${filling} gebraten.`,
  couscous: filling => `Der Couscous quillt separat und wird dann mit ${filling} gemischt.`,
  balls: filling => `Die Hackbällchen werden in der Pfanne gebraten und mit ${filling} serviert.`,
};

function cardDescription(recipe) {
  if(cardCopy[recipe.id]) return cardCopy[recipe.id];
  if(recipe.description) return recipe.description;
  const filling=recipe.title.match(/ mit (.+?)(?: · |$)/)?.[1]?.replace(/^Roten /,'roten ');
  const seasonal=recipe.id.match(/^remy-season-\d+-\d+-(\d+)$/);
  const snack=recipe.id.match(/^remy-new-snack-\d+-(\d+)$/);
  if(seasonal && filling) return seasonalCardNotes[Number(seasonal[1])](filling);
  if(snack && filling) return snackCardNotes[Number(snack[1])](filling);
  const family=recipe.photoFamily ?? recipe.asset?.match(/^remy-family-(.+)\.webp$/)?.[1];
  if(filling && familyCardNotes[family] && !recipe.id.startsWith('remy-hausmann-')) return familyCardNotes[family](filling);
  // Individual recipes retain a concrete detail from their cooking instructions.
  const finalStep=recipe.steps.at(-1);
  return finalStep.match(/^.+?[.!?](?=\s+\p{Lu}|$)/u)?.[0] ?? finalStep;
}

for(const recipe of RECIPES) recipe.description=cardDescription(recipe);
