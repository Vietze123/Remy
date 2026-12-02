const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const fmt = n => Number(n.toFixed(2)).toLocaleString('de-DE');
const days=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
const today=new Date();const monday=new Date(today);monday.setDate(today.getDate()-(today.getDay()+6)%7);const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let state={people:2,plans:{},checked:{},week:iso(monday),filter:'all',vegan:false,maxTime:0,timeFilterVersion:2};
function storedRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T12:00:00');
  return Number.isFinite(date.getTime()) && iso(date) === value;
}

try {
  const saved = storedRecord(remyAccount.read());
  state = {...state,...saved};
  state.people = Math.max(1,Math.min(12,Math.round(Number(state.people) || 2)));
  state.plans = storedRecord(state.plans);
  state.checked = storedRecord(state.checked);
  state.week = validDate(state.week) ? state.week : iso(monday);
  if (saved.timeFilterVersion !== 2 && state.maxTime === 60) state.maxTime = 0;
  state.maxTime = [0,10,15,20,25,30,45,60].includes(state.maxTime) ? state.maxTime : 0;
  state.timeFilterVersion = 2;
  state.filter = ['all','vegetarian','quick','protein'].includes(state.filter) ? state.filter : 'all';
} catch {}
let view='discover',history=[],busy=false,pendingDay=null,detailPeople=state.people,detailId=null;
const recipeIndex = new Map(RECIPES.map(recipe => [recipe.id, recipe]));
const recipeById = id => recipeIndex.get(id);
const safeMealKey = /^[a-zA-Z0-9._-]{1,100}$/;

function validMeal(meal) {
  return meal && recipeById(meal.id) && typeof meal.key === 'string' && safeMealKey.test(meal.key) &&
    Number.isInteger(meal.day) && meal.day >= 0 && meal.day < days.length &&
    Number.isInteger(meal.people) && meal.people >= 1 && meal.people <= 12;
}

function meals(week = state.week) {
  const entries = state.plans[week];
  return Array.isArray(entries) ? entries.filter(validMeal) : [];
}

function totalRecipeTime(recipe) {
  return recipe.totalTime ?? recipe.time;
}

function timeLabel(recipe) {
  const wait = totalRecipeTime(recipe) - recipe.time;
  const waitLabel = wait % 60 === 0 ? `${fmt(wait / 60)} Std.` : `${fmt(wait)} Min.`;
  return wait > 0 ? `${fmt(recipe.time)} Min. aktiv · ${waitLabel} Wartezeit` : `${fmt(recipe.time)} Min.`;
}
function save(){try{remyAccount.write(state);}catch{toast('Speichern auf diesem Gerät ist gerade nicht möglich.');}}
function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').classList.remove('show'),3000)}
function withinTimeFilter(recipe) {
  return state.maxTime === 0 || totalRecipeTime(recipe) <= state.maxTime;
}

function hiddenRecipeIds() {
  return Array.isArray(state.hiddenRecipes) ? state.hiddenRecipes : [];
}

function suggestedRecipes() {
  const hidden = new Set(hiddenRecipeIds());
  return RECIPES.filter(recipe => !hidden.has(recipe.id));
}

function setRecipeHidden(id, hidden) {
  const ids = new Set(hiddenRecipeIds());
  if (hidden) ids.add(id);
  else ids.delete(id);
  state.hiddenRecipes = [...ids];
  resetRecipeDeck();
  save();
  render();
}

function openHiddenRecipes() {
  const ids = new Set(hiddenRecipeIds());
  const recipes = RECIPES.filter(recipe => ids.has(recipe.id))
    .sort((a,b) => a.title.localeCompare(b.title,'de'));
  openModal(`<h2>Ausgeblendete Rezepte</h2>
    <p class="muted">Auf diesem Browser ausgeblendete Rezepte erscheinen erst nach dem Wiedereinblenden wieder in Vorschlägen.</p>
    ${recipes.length ? `<ul class="balance-log">${recipes.map(recipe => `<li class="planner-result"><strong>${recipe.title}</strong>
      <div><button type="button" class="cook-secondary" data-restore-recipe="${recipe.id}">Wieder einblenden</button></div></li>`).join('')}</ul>` :
      '<p>Du hast noch keine Rezepte ausgeblendet.</p>'}`);
  $('#modal-content').querySelectorAll('[data-restore-recipe]').forEach(button => {
    button.setAttribute('aria-label', 'Wieder einblenden: '+recipeById(button.dataset.restoreRecipe).title);
    button.onclick = () => {
      setRecipeHidden(button.dataset.restoreRecipe,false);
      openHiddenRecipes();
      ($('#modal-content').querySelector('[data-restore-recipe]') ?? $('.close-modal')).focus();
      toast('Rezept wieder eingeblendet.');
    };
  });
}

function available() {
  return suggestedRecipes().filter(recipe => dietFits(recipe) && kindFits(recipe) && withinTimeFilter(recipe) && advancedRecipeFits(recipe) &&
    (state.filter !== 'vegetarian' || recipe.vegetarian) &&
    (state.filter !== 'quick' || totalRecipeTime(recipe) < 30) &&
    (state.filter !== 'protein' || recipe.nutrients[1] >= 30));
}
let recipeDeck = null;
let deckPosition = 0;

function shuffledRecipes(list, previousId) {
  const shuffled = [...list];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  if (shuffled.length > 1 && shuffled[0].id === previousId) {
    const j = 1 + Math.floor(Math.random() * (shuffled.length - 1));
    [shuffled[0], shuffled[j]] = [shuffled[j], shuffled[0]];
  }
  // Avoid clustering dishes that use the same preparation or seasonal filling.
  const style = recipe => recipe?.photoFamily ?? recipe?.asset?.match(/^remy-family-(.+)\.webp$/)?.[1];
  const filling = recipe => recipe?.id.match(/^remy-season-\d+-\d+|^remy-new-snack-\d+/)?.[0];
  const lastStyles = [style(recipeById(previousId))];
  const lastFillings = [filling(recipeById(previousId))];
  for (let i=0;i<shuffled.length;i++) {
    const previous=recipeById(previousId);
    const inWindow = candidate => candidate !== undefined && candidate.id !== previousId &&
      (candidate.asset ?? candidate.image) !== (previous?.asset ?? previous?.image) &&
      (!style(candidate) || !lastStyles.includes(style(candidate))) &&
      (!filling(candidate) || !lastFillings.includes(filling(candidate)));
    // Keep the initial shuffle whenever it already offers a different kind of dish.
    if (!inWindow(shuffled[i])) {
      const stop = Math.min(i+25,shuffled.length);
      for (let next=i+1;next<stop;next++) {
        if (inWindow(shuffled[next])) {
          [shuffled[i],shuffled[next]]=[shuffled[next],shuffled[i]];
          break;
        }
      }
    }
    lastStyles.push(style(shuffled[i]));
    lastFillings.push(filling(shuffled[i]));
    if (lastStyles.length>2) lastStyles.shift();
    if (lastFillings.length>7) lastFillings.shift();
    previousId=shuffled[i].id;
  }
  return shuffled;
}

function resetRecipeDeck() {
  recipeDeck = null;
  deckPosition = 0;
}

function current() {
  if (!recipeDeck) recipeDeck = shuffledRecipes(available());
  return recipeDeck[deckPosition];
}

function advanceRecipeDeck() {
  const previous = current();
  if (!previous) return;
  deckPosition++;
  if (deckPosition === recipeDeck.length) {
    recipeDeck = shuffledRecipes(recipeDeck, previous.id);
    deckPosition = 0;
  }
}

function rememberSwipe(deck, position, meal) {
  history.push({deck, position, key: meal?.key, week: state.week});
  if (history.length > 100) history.shift();
}
function macros(recipe) {
  const columns = macroIndices.map(i => {
    const value = recipe.nutrients[i];
    const percent = nutrientPercent(i, value);
    return `<div class="macro"><div class="macro-value">${fmt(value)}<small>${NUTRIENTS[i][1]}</small></div>
      <div class="macro-label">${NUTRIENTS[i][0]}</div><div class="bar"><span style="width:${Math.min(100, percent)}%"></span></div>
      <div class="macro-percent">${percent} %</div></div>`;
  });
  return `<div class="macro-grid">${columns.join('')}</div><p class="macro-legend">${goalLabel()}</p>`;
}
const catalogCuisineTags = {"bowl":"Mittelmeerraum","pasta":"Italien","curry":"Indien / Südasien","wrap":"Mexiko / Tex-Mex","tofu":"Ostasien","sweetpotato":"Mittelmeerraum","frittata":"Italien","sesame-tray":"Ostasien","spinach-omelette":"Frankreich","bean-rice":"Mexiko / Tex-Mex","chickpea-pasta":"Italien","skyr-bowl":"Island","hummus-sticks":"Levante","apple-porridge":"Vereinigtes Königreich","tomato-beans":"Mittelmeerraum","carrot-tahini":"Levante","lentil-dal":"Indien / Südasien","broccoli-potato":"Mittelmeerraum","blackbean-quinoa":"Mexiko / Tex-Mex","tomato-feta-rice":"Griechenland","cod-potatoes":"Nordeuropa","tofu-broccoli-quinoa":"Ostasien","turkey-pasta":"Italien","lemon-chickpea-pasta":"Italien","pepper-shakshuka":"Nordafrika / Maghreb","whitebean-potato-soup":"Mittelmeerraum","banana-oats":"Vereinigtes Königreich","banana-skyr":"Island","hummus-rice-cakes":"Levante","pb-banana-toast":"USA","chocolate-skyr":"Island","blueberry-pancakes":"USA","remy-pasta-aubergine-style":"Italien","remy-pasta-garden":"Italien","remy-pasta-tuna":"Italien","remy-pasta-chicken":"Italien","remy-pasta-tomato-bean":"Italien","remy-pasta-salmon":"Italien","remy-pasta-pepper-feta":"Italien","remy-pasta-mushroom-lentil":"Italien","remy-pasta-turkey-peas":"Italien","remy-rice-sweet-curry":"Indien / Südasien","remy-rice-edamame-style":"Ostasien","remy-rice-tofu-ginger":"Ostasien","remy-rice-beans-feta":"Mittelmeerraum","remy-quinoa-pea-carrot":"Levante","remy-quinoa-broccoli-feta":"Mittelmeerraum","remy-quinoa-bean-tahini":"Levante","remy-potato-broccoli-tofu":"Ostasien","remy-potato-tomato-mozz":"Italien","remy-soup-sweet-coconut":"Indien / Südasien","remy-stew-pepper-lentil":"Indien / Südasien","remy-wrap-tofu-spinach":"Ostasien","remy-wrap-white-mozz":"Italien","remy-salad-chickpea-cucumber":"Mittelmeerraum","remy-salad-tofu-carrot":"Ostasien","remy-salad-caprese-beans":"Italien","remy-noodles-tofu-ginger":"Ostasien","remy-noodles-salmon-pepper":"Ostasien","remy-noodles-tahini-chickpea":"Levante","remy-noodles-turkey-zucchini":"Ostasien","remy-noodles-curry-coconut":"Indien / Südasien","remy-noodles-cod-broccoli":"Ostasien","remy-pan-tofu-sweet":"Ostasien","remy-pan-salmon-coconut":"Indien / Südasien","remy-couscous-chickpea-carrot":"Nordafrika / Maghreb","remy-couscous-pepper-feta":"Nordafrika / Maghreb","remy-couscous-chicken-broccoli":"Nordafrika / Maghreb","remy-couscous-white-zucchini":"Nordafrika / Maghreb","remy-couscous-tuna-corn":"Nordafrika / Maghreb","remy-couscous-salmon-spinach":"Nordafrika / Maghreb","remy-couscous-tofu-mushroom":"Nordafrika / Maghreb","remy-couscous-black-tomato":"Nordafrika / Maghreb","remy-couscous-turkey-ginger":"Nordafrika / Maghreb","remy-snack-cheese-nachos":"Mexiko / Tex-Mex","remy-snack-tortilla-pizza":"Italien","remy-snack-sweet-popcorn":"USA","remy-snack-quesadilla":"Mexiko / Tex-Mex","remy-snack-cucumber-hummus-bites":"Levante","remy-snack-caprese-bites":"Italien","remy-snack-apple-cheddar":"Vereinigtes Königreich","remy-snack-paprika-popcorn":"USA","remy-snack-mini-bean-tacos":"Mexiko / Tex-Mex","remy-snack-cheese-toast":"Italien"};
function cuisineTag(recipe) {
  const cuisine = recipe.cuisine || catalogCuisineTags[recipe.id] || (!state.ownRecipes[recipe.id] ? 'International' : '');
  return cuisine ? `<span class="cuisine-tag" aria-label="Küche: ${cuisine}">${cuisine}</span>` : '';
}
function cardRecipeMedia(recipe) {
  const img=recipePhotoImage(recipe,{width:800,draggable:false});
  if(img) return `<div class="food-image">${img}<span class="photo-credit">${recipe.sharedPhoto?'KI-Beispielfoto':'KI-Serviervorschlag'}</span></div>`;
  const ingredients=Object.entries(recipe.ingredients)
    .sort(([a,x],[b,y])=>y*(unitWeights[b]??1)-x*(unitWeights[a]??1))
    .slice(0,3).map(([id])=>`<li>${INGREDIENTS[id][0]}</li>`).join('');
  return `<div class="card-ingredients"><strong>Hauptzutaten</strong><ul>${ingredients}</ul></div>`;
}
function renderCard(){let r=current();const card=$('#recipe-card');card.className='recipe-card';card.style.transform='';if(!r){card.innerHTML='<div class="empty"><h2>Gerade kein Treffer.</h2><p>Gluten- und Laktosefilter bleiben aktiv. Du kannst die übrigen Filter zurücksetzen.</p><button class="primary" id="reset-filters">Weitere Filter zurücksetzen</button></div>';$('#reset-filters').onclick=()=>{state.filter='all';state.vegan=false;state.recipeKind='all';state.maxTime=0;state.advancedRecipeFilters=normalizeRecipeFilters();resetRecipeDeck();save();render();};return}card.innerHTML=`<div class="swipe-stamp" aria-hidden="true"></div>${cardRecipeMedia(r)}<div class="card-content"><p class="recipe-meta">${timeLabel(r)}${r.kind === "snack" ? " · Snack" : ""}${r.vegan ? " · Vegan" : r.vegetarian ? " · Vegetarisch" : ""}${cuisineTag(r)}</p><h2>${r.title}</h2><p class="recipe-description">${r.description}</p><div class="nutrition-head">Nährwerte <span>Pro Portion · geschätzt</span></div>${macros(r)}</div>`;}
function renderMini(){const list=meals(),count=new Set(list.map(m=>m.day)).size;$('#nav-count').textContent=list.length;$('#week-progress').innerHTML=`<div class="progress-top"><span>${count} von 7 Tagen geplant</span><strong>${count===7?'Woche geplant':''}</strong></div><div class="week-progress-bar"><span style="width:${count/7*100}%"></span></div>`;$('#mini-week').innerHTML=days.map((d,i)=>{const m=list.find(m=>m.day===i);return `<div class="mini-day"><span class="day-abbr">${d.slice(0,2)}</span>${m?`<button class="mini-meal" data-detail="${m.id}" data-meal="${m.key}">${recipePhotoImage(recipeById(m.id),{width:100,decorative:true,lazy:true})}<span>${recipeById(m.id).title}${list.filter(x=>x.day===i).length>1?' + weitere':''}</span></button>`:`<button class="day-placeholder" data-add-day="${i}">Noch offen <span>＋</span></button>`}</div>`}).join('');}
function renderWeek() {
  const list = meals();
  $('#week-date').value = state.week;
  const today = iso(new Date());
  $('#full-week').innerHTML = days.map((day,i) => {
    const isToday = dateInWeek(state.week,i) === today;
    const planned = list.filter(meal => meal.day === i);
    return `<article class="week-row${isToday ? ' week-today' : ''}" ${isToday ? 'aria-current="date"' : ''}>
      <div class="week-day">${day}${isToday ? '<span class="week-today-label">Heute</span>' : ''}<div class="muted">${dateForDay(i)}</div></div>
      <div class="week-meals">${planned.map(renderPlannedMeal).join('')}
      <button class="${planned.length ? 'add-day' : 'primary week-choose'}" data-add-day="${i}">${planned.length ? '+ Weiteres Gericht' : 'Gericht wählen'}</button></div></article>`;
  }).join('');
  $('#week-summary').innerHTML = list.length ? `<div class="summary-box"><strong>${list.length} Einträge · ${new Set(list.map(meal => meal.day)).size} geplante Tage</strong></div>` : '';
}

function renderPlannedMeal(meal) {
  const recipe = recipeById(meal.id);
  const leftovers = isLeftover(meal);
  const reserved = leftovers ? 0 : reservedLeftovers(state.week,meal.key);
  const label = leftovers ? 'Reste · schon eingeplant zum Kochen' : reserved ? `${reserved} Portionen für Reste reserviert` : timeLabel(recipe);
  return `<div class="week-meal">${recipePhotoImage(recipe,{width:180,decorative:true,lazy:true})}<div class="week-meal-title">
    <button data-detail="${recipe.id}" data-meal="${meal.key}">${recipe.title}</button><small>${label} · ${recipe.nutrients[0] === null ? 'Energie nicht eingetragen' : recipe.nutrients[0]+' kcal / Portion'}</small></div>
    ${!leftovers ? `<button class="cook-shortcut" data-cook-meal="${meal.key}">Kochen</button>` : ''}
    <div class="portions"><button data-adjust="${meal.key}" data-delta="-1" aria-label="Eine Portion weniger">−</button><span>${meal.people} Port.</span>
    <button data-adjust="${meal.key}" data-delta="1" aria-label="Eine Portion mehr">+</button></div>
    <select data-move="${meal.key}" aria-label="Tag ändern">${days.map((day,i)=>`<option value="${i}" ${i===meal.day?'selected':''}>${day}</option>`).join('')}</select>
    ${!leftovers ? `<button class="cook-secondary" data-leftover="${meal.key}">Reste</button>` : ''}
    ${eatenButton(recipe.id)}<button class="remove" data-remove="${meal.key}" aria-label="Gericht entfernen">×</button></div>`;
}
function dateForDay(day){const d=new Date(state.week+'T12:00:00');d.setDate(d.getDate()+day);return d.toLocaleDateString('de-DE',{day:'numeric',month:'short'})}
function shopping() {
  const totals = {};
  for (const meal of meals()) {
    if (isLeftover(meal)) continue;
    for (const [id,amount] of Object.entries(recipeById(meal.id).ingredients)) {
      totals[id] = (totals[id] || 0) + amount * meal.people;
    }
  }
  return Object.entries(totals).map(([id,required]) => {
    const [name,unit,group] = INGREDIENTS[id];
    const fromStock = Math.min(required,inventoryAmount(id));
    return {id,name,unit,group,required,fromStock,qty:Math.max(0,required-fromStock)};
  }).filter(item => item.qty > 1e-8);
}

// Example retail sizes in the recipe units. For drained ingredients these are
// the usable contents, rather than the total weight with packing liquid.
const shoppingPackSizes = {
  quinoa:[250,500], chickpeas:[240], spinach:[125,200], feta:[150,200], oil:[250,500],
  salt:[500], pepper:[50], pasta:[500], passata:[500,700], parmesan:[100,200],
  rice:[500,1000], yogurt:[150,500], curry:[50], lentil:[500], coconut:[200,400],
  tortilla:[6,8], beans:[240,255], corn:[140,285], tofu:[200,400], soy:[150,250],
  sesame:[100], noodles:[200,250], egg:[6,10], skyrLF:[400,500], yogurtLF:[150,500],
  oatsGF:[450,500], walnuts:[200], peanut:[250,350], hummus:[200], bread:[500],
  cottage:[200], whiteBeans:[240], blackBeans:[240], tahini:[250,300], turkey:[400,500],
  cinnamon:[40], cocoa:[125], peas:[450,750], couscous:[500], tuna:[130,150],
  mozzarella:[125], cheddar:[150,200], chips:[125,200], darkChoc:[100], sugar:[1000],
  dates:[200,250], popcorn:[500], flour:[1000], bakingPowder:[15,75], biscuits:[200],
  sweetPaprika:[50], olives:[150], bellPeppers:[190], miso:[200], gochujang:[200,500],
  cumin:[40], thyme:[15], mustard:[200], honey:[250,500], maple:[250], chia:[200,250],
  groundBeef:[400,500], groundPork:[400,500], groundMixed:[400,500],
};
const drainedShoppingItems = new Set(['chickpeas','beans','corn','whiteBeans','blackBeans','tuna','olives','bellPeppers']);

function shoppingPurchaseSuggestion({id,qty,unit}) {
  const sizes = shoppingPackSizes[id];
  if (!sizes) {
    const wholePieces = Math.ceil(qty - 1e-8);
    return ['Stück','Stk.'].includes(unit) && wholePieces - qty > 1e-8 ? `${wholePieces} Stück kaufen` : '';
  }
  const [pack] = sizes.map(size => {
    const count = Math.ceil((qty - 1e-8) / size);
    return {size,count,total:count * size};
  }).sort((a,b) => a.total - b.total || a.count - b.count);
  return `z. B. ${pack.count} × ${fmt(pack.size)} ${unit}${drainedShoppingItems.has(id) ? ' Abtropfgewicht' : ''}`;
}
let shoppingDoneOpen = false;

function renderShop() {
  const items = shopping();
  const mealCount = meals().length;
  const list = $('#shopping-list');
  const isChecked = item => !!state.checked[state.week+'|'+item.id];
  const openItems = items.filter(item=>!isChecked(item));
  const doneItems = items.filter(isChecked);
  $('#shopping-count').textContent = `${openItems.length} offen · ${doneItems.length} erledigt`;
  $('#copy-list').disabled = !items.length;
  if (!items.length) {
    list.innerHTML = mealCount
      ? '<div class="empty"><h2>Für diese Woche ist kein Einkauf nötig.</h2><p>Die Vorräte decken deinen Bedarf, oder es stehen nur Reste im Plan.</p><button class="cook-secondary" data-stock-open="true">Vorräte ansehen</button></div>'
      : '<div class="empty"><h2>Dein Einkauf beginnt mit Appetit.</h2><p>Plane dein erstes Gericht. Die Zutaten landen dann automatisch hier.</p><button class="primary" data-view="discover">Gerichte entdecken</button></div>';
    return;
  }
  function renderGroups(entries) {
    const groups = [...new Set(entries.map(item => item.group))];
    return groups.map(group => {
      const rows = entries.filter(item => item.group === group).map(item => {
      const pack = shoppingPurchaseSuggestion(item);
      const checked = state.checked[state.week+'|'+item.id] ? 'checked' : '';
      return `<label class="shopping-item"><input type="checkbox" data-check="${item.id}" ${checked}>
        <span>${item.name}${pack ? `<small class="shopping-pack">${pack}</small>` : ''}</span>
        <b>${fmt(item.qty)} ${item.unit}<small class="stock-note">benötigt</small>${item.fromStock ? `<small class="stock-note">${fmt(item.fromStock)} ${item.unit} vorrätig</small>` : ''}</b></label>`;
    });
      return `<div class="shopping-group"><h3>${group}</h3>${rows.join('')}</div>`;
    }).join('');
  }
  list.innerHTML = (openItems.length ? renderGroups(openItems) : '<p>Alles erledigt.</p>') +
    (doneItems.length ? `<details id="shopping-done" ${shoppingDoneOpen ? 'open' : ''}><summary>Erledigt (${doneItems.length})</summary>${renderGroups(doneItems)}</details>` : '');
  const done = list.querySelector?.('#shopping-done');
  if (done) done.ontoggle = () => { if (done.isConnected) shoppingDoneOpen = done.open; };
}
function render(){renderCard();renderMini();plannerFilterSummary();if(view==='week')renderWeek();if(view==='shop')renderShop();if(view==='cook')renderCook();if(view==='balance')renderDailyBalance();$('#people-label').textContent=`${state.people} ${state.people===1?'Person':'Personen'}`;$$('[data-filter]').forEach(b=>b.classList.toggle('selected',b.dataset.filter===state.filter));}
function setView(nextView) {
  const pages = {
    balance: ['Tagesbilanz', 'Deine Tagesbilanz', 'Was du heute gegessen hast.'],
    discover: ['Entdecken', 'Rezepte entdecken', ''],
    week: ['Wochenplan', 'Wochenplan', 'Portionen und Tage deiner geplanten Gerichte ändern.'],
    shop: ['Einkaufsliste', 'Einkaufsliste', 'Hake ab, was schon im Korb ist.'],
    cook: ['Kochen', 'Kochen', 'Wähle ein Gericht aus deinem Wochenplan.'],
  };
  if (!Object.hasOwn(pages,nextView)) return;
  if (nextView !== 'discover') pendingDay = null;
  view = nextView;
  document.body.dataset.view = view;
  const [name, title, subtitle] = pages[view];
  $('#crumb').textContent = name;
  $('#page-title').innerHTML = title;
  $('#page-subtitle').textContent = subtitle;
  for (const page of Object.keys(pages)) $('#'+page+'-view').hidden = page !== view;
  for (const link of $$('[data-view]')) link.classList.toggle('active', link.dataset.view === view);
  render();
  window.scrollTo({top:0, behavior:'smooth'});
}
function uncheckIncreasedIngredients(recipe) {
  for (const id of Object.keys(recipe.ingredients)) delete state.checked[state.week+'|'+id];
}

function addRecipe(id,people=state.people,day=pendingDay,onAssigned) {
  const recipe = recipeById(id);
  if (!recipe || !Number.isInteger(people) || people < 1 || people > 12) return false;
  const list = meals();
  if (day === null) {
    day = days.findIndex((_,i) => !list.some(meal => meal.day === i));
    if (day === -1) { openAssign(id,people,onAssigned); return false; }
  }
  if (!Number.isInteger(day) || day < 0 || day >= days.length) return false;
  const meal = {id,people,day,key:globalThis.crypto?.randomUUID?.() || String(Date.now())+Math.random()};
  state.plans[state.week] = [...list,meal];
  uncheckIncreasedIngredients(recipe);
  pendingDay = null;
  save();
  renderMini();
  toast(`Auf dem Plan: ${days[day]} · ${people} ${people===1?'Person':'Personen'}`);
  return meal;
}
function openAssign(id, people, onAssigned) {
  openModal(`<h2>Tag auswählen</h2><p class="muted">Alle Tage sind schon belegt. Du kannst ein weiteres Gericht hinzufügen.</p>
    <label class="field">Tag<select id="assign-day">${days.map((day,i) => `<option value="${i}">${day}</option>`).join('')}</select></label>
    <button class="primary full-width" id="assign-save">Gericht hinzufügen</button>`);
  $('#assign-save').onclick = () => {
    const meal = addRecipe(id, people, Number($('#assign-day').value));
    if (!meal) return;
    onAssigned?.(meal);
    $('#modal').close();
    render();
  };
}
function swipe(liked) {
  const recipe = current();
  if (busy || !recipe) return false;
  const deck = recipeDeck;
  const position = deckPosition;
  const accepted = meal => {
    rememberSwipe(deck, position, meal);
    if (recipeDeck === deck) advanceRecipeDeck();
  };
  const meal = liked ? addRecipe(recipe.id, state.people, pendingDay, accepted) : null;
  if (liked && !meal) return false;
  rememberSwipe(deck, position, meal);
  busy = true;
  const activeCard=$('#recipe-card');
  activeCard.classList.add(liked ? 'leaving-right' : 'leaving-left');
  activeCard.style.transform='';
  setTimeout(() => {
    if (recipeDeck === deck) advanceRecipeDeck();
    renderCard();
    busy = false;
  }, window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : 240);
  return true;
}
function undo() {
  if (busy) return;
  const last = history.at(-1);
  if (!last) { toast('Noch kein Swipe zum Zurücknehmen.'); return; }
  if (last.key && !canRemoveMeal(last.week,last.key)) return;
  history.pop();
  if (last.key) {
    clearCookProgress(last.key, last.week);
    state.plans[last.week] = meals(last.week).filter(meal => meal.key !== last.key);
  }
  const activeRecipes = new Set(available().map(recipe => recipe.id));
  const sameFilter = last.deck.length === activeRecipes.size && last.deck.every(recipe => activeRecipes.has(recipe.id));
  if (sameFilter) {
    recipeDeck = last.deck;
    deckPosition = last.position;
  }
  save();
  render();
  toast('Letzter Swipe zurückgenommen.');
}
function openModal(html){$('#modal-content').innerHTML=html;if(!$('#modal').open)$('#modal').showModal()}
let detailMode = "recipe";
function detail(id,people=state.people,mode="recipe"){detailId=id;detailPeople=people;detailMode=mode;drawDetail()}
function drawDetail(){const r=recipeById(detailId);openModal(`${plannerDetailBack ? '<button class="cook-secondary" data-planner-return="true">Zurück zu den Vorschlägen</button>' : ''}${detailMode === 'surprise' ? '<div class="snack-surprise-heading"><strong>Snack-Überraschung</strong><button class="cook-secondary" data-snack-again="true">Anderer Snack</button></div>' : ''}<div class="eyebrow">${timeLabel(r)} · ${r.kind === 'snack' ? 'Snack' : 'Hauptgericht'}${cuisineTag(r)}</div><h2>${r.title}</h2><div class="routine-actions">${favoriteButton(r.id)}${r.nutrients.every(Number.isFinite) ? eatenButton(r.id) : ''}</div><p class="muted">${r.description}</p>${recipePhotoImage(r,{className:"detail-photo"})}<div class="detail-tools"><strong>Zutaten</strong><button type="button" class="cook-secondary" id="recipe-adapt">Rezept mit KI anpassen</button><div class="portions"><button id="detail-minus" aria-label="Eine Person weniger">−</button><span>${detailPeople} ${detailPeople===1?'Person':'Personen'}</span><button id="detail-plus" aria-label="Eine Person mehr">+</button></div></div>${Object.entries(r.ingredients).map(([id,q])=>`<div class="ingredient"><span>${INGREDIENTS[id][0]}</span><strong>${fmt(q*detailPeople)} ${INGREDIENTS[id][1]}</strong></div>`).join('')}<h3>So wird’s lecker</h3><ol class="steps">${r.steps.map(s=>`<li>${s}</li>`).join('')}</ol><h3>Nährwerte pro Portion</h3><div class="nutrient-row"><b>Nährstoff</b><b>Menge</b><b>Tageswert</b></div>${NUTRIENTS.map(([name,unit,ref],i)=>`<div class="nutrient-row"><span>${name}</span><strong>${r.nutrients[i] === null ? '–' : fmt(r.nutrients[i])+' '+unit}</strong><span>${r.nutrients[i] !== null && nutrientPercent(i,r.nutrients[i]) !== null ? nutrientPercent(i,r.nutrients[i]) + ' %' : '–'}</span></div>`).join('')}<p class="detail-source">Geschätzte Nährwerte, abhängig von Produkt und Zubereitung. Portionsänderungen skalieren die Zutaten; die Werte pro Portion bleiben gleich. Referenzmenge für einen durchschnittlichen Erwachsenen: 8.400 kJ / 2.000 kcal. Die Prozente beziehen sich auf deine eigenen Tageswerte, sofern eingestellt, sonst auf die EU-Referenz. Für Ballaststoffe ist hier keine EU-Referenz hinterlegt. Vitamine und Mineralstoffe sind mangels verlässlicher Rezeptdaten nicht ausgewiesen.<br><a href="https://eur-lex.europa.eu/eli/reg/2011/1169/2018-01-01/eng" target="_blank" rel="noopener">Quelle: EU-Verordnung 1169/2011, Anhang XIII</a>${r.hasMatchingPhoto === false || r.asset === "remy.webp" ? "" : r.sharedPhoto ? " · Foto: KI-Beispielfoto." : " · Foto: KI-Serviervorschlag."}</p>${!state.ownRecipes[r.id] ? `<div><button type="button" id="detail-visibility" class="cook-secondary">${hiddenRecipeIds().includes(r.id) ? 'Wieder einblenden' : 'Rezept ausblenden'}</button></div>` : ''}<button id="detail-add" class="primary full-width">Für ${detailPeople} ${detailPeople===1?'Person':'Personen'} einplanen</button>`);const visibility=$('#detail-visibility');if(visibility)visibility.onclick=()=>{const hidden=!hiddenRecipeIds().includes(r.id);setRecipeHidden(r.id,hidden);$('#modal').close();toast(hidden?'Rezept ausgeblendet. Unter „Meine Küche“ kannst du es wieder einblenden.':'Rezept wieder eingeblendet.');};$('#recipe-adapt').onclick=()=>openRecipeAdaptation(r,detailPeople,detailMode);$('#detail-minus').onclick=()=>{detailPeople=Math.max(1,detailPeople-1);drawDetail()};$('#detail-plus').onclick=()=>{detailPeople=Math.min(12,detailPeople+1);drawDetail()};$('#detail-add').onclick=()=>{const m=addRecipe(r.id,detailPeople,detailMode === 'discovery' ? pendingDay : null);if(m){$('#modal').close();render()}}}
document.addEventListener('click',e=>{const b=e.target.closest('button, a[data-view]');if(!b)return;if(b.dataset.cookMeal){selectCookMeal(b.dataset.cookMeal);setView('cook');return}if(b.dataset.view){e.preventDefault();setView(b.dataset.view);return}if(b.dataset.filter){state.filter=b.dataset.filter;resetRecipeDeck();save();render();return}if(b.dataset.detail){const m=meals().find(x=>x.key===b.dataset.meal);detail(b.dataset.detail,m?.people||state.people);return}if(b.dataset.addDay!==undefined){pendingDay=Number(b.dataset.addDay);setView('discover');toast(`Dein nächster Swipe plant für ${days[pendingDay]}.`);return}if(b.dataset.adjust){const m=meals().find(x=>x.key===b.dataset.adjust);if(m){const next=Math.max(1,Math.min(12,m.people+Number(b.dataset.delta)));if(!allowedPortions(m,next)){toast('Die für Reste reservierten Portionen müssen zum Kochplan passen.');return}if(next>m.people&&!isLeftover(m))uncheckIncreasedIngredients(recipeById(m.id));m.people=next;save();render()}return}if(b.dataset.remove){if(!canRemoveMeal(state.week,b.dataset.remove))return;clearCookProgress(b.dataset.remove);state.plans[state.week]=meals().filter(m=>m.key!==b.dataset.remove);save();render();toast('Gericht aus dem Plan entfernt.')}});
document.addEventListener('change',e=>{if(e.target.dataset.move){const m=meals().find(x=>x.key===e.target.dataset.move);const day=Number(e.target.value);if(!m||!Number.isInteger(day)||day<0||day>=days.length)return;if(!allowedMealDay(m,day)){toast('Reste müssen nach dem Kochtag liegen.');render();return}m.day=day;save();render()}if(e.target.dataset.check){state.checked[state.week+'|'+e.target.dataset.check]=e.target.checked;save();renderShop();const replacement=$(`[data-check="${e.target.dataset.check}"]`);if(replacement && !replacement.closest('details:not([open])'))replacement.focus();else $('#shopping-done summary')?.focus()}});
$('#skip').onclick=()=>swipe(false);$('#like').onclick=()=>swipe(true);$('#detail').onclick=()=>{if(!busy&&current())detail(current().id,state.people,'discovery')};$('#undo').onclick=undo;
$('#week-date').onchange=e=>{if(!validDate(e.target.value))return;const d=new Date(e.target.value+'T12:00:00');d.setDate(d.getDate()-(d.getDay()+6)%7);state.week=iso(d);pendingDay=null;save();render()};
$('.close-modal').onclick=()=>$('#modal').close();$('#modal').addEventListener('click',e=>{if(e.target===$('#modal')){const rect=$('#modal').getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)$('#modal').close()}});
$('#people-open').onclick=()=>{openModal(`<h2>Wie viele essen mit?</h2><p class="muted">Diese Personenzahl gilt für neue Gerichte. Bereits geplante Portionen kannst du direkt im Wochenplan ändern.</p><label class="field">Personen<input id="people-input" type="number" min="1" max="12" value="${state.people}"></label><button class="primary full-width" id="save-people">Übernehmen</button>`);$('#save-people').onclick=()=>{let n=Number($('#people-input').value);if(!Number.isInteger(n)||n<1||n>12){toast('Bitte 1 bis 12 Personen eingeben.');return}state.people=n;save();render();$('#modal').close()}};
$('#copy-list').onclick=async()=>{
  const rows = shopping().map(item => {
    const checked = state.checked[state.week+'|'+item.id] ? '☑' : '☐';
    const pack = shoppingPurchaseSuggestion(item);
    return `${checked} ${fmt(item.qty)} ${item.unit} ${item.name}${pack ? ` (${pack})` : ''}`;
  });
  const text = 'Remy – Einkaufsliste\nWoche ab '+state.week+'\n\n'+rows.join('\n');
  try {
    await navigator.clipboard.writeText(text);
    toast('Einkaufsliste kopiert.');
  } catch {
    openModal('<h2>Deine Einkaufsliste</h2><p class="muted">Markiere die Liste zum Kopieren.</p><textarea id="copy-fallback" style="width:100%;min-height:280px;font:14px monospace"></textarea>');
    $('#copy-fallback').value=text;
    $('#copy-fallback').select();
  }
};
let swipeStart = null;
const card = $('#recipe-card');

function swipeDistance(width) {
  return Math.max(58,Math.min(105,width*.27));
}

function swipeDirection(gesture,x,now) {
  const dx=x-gesture.x;
  if (gesture.axis!=='horizontal') return null;
  const speed=(x-gesture.sampleX)/Math.max(1,now-gesture.sampleTime);
  const farEnough=Math.abs(dx)>=gesture.threshold;
  const fastEnough=Math.abs(dx)>=38 && now-gesture.sampleTime<=120 &&
    Math.abs(speed)>=.55 && Math.sign(speed)===Math.sign(dx);
  return farEnough || fastEnough ? dx>0 : null;
}

function clearSwipeGesture(keepTransform=false) {
  swipeStart=null;
  card.classList.remove('swipe-dragging');
  if(!keepTransform) card.style.transform='';
  const stamp=card.querySelector('.swipe-stamp');
  if(stamp) stamp.style.opacity=0;
}

card.addEventListener('pointerdown',event=>{
  if(swipeStart || busy || view!=='discover' || $('#modal').open || !current() || event.isPrimary===false ||
      event.target.closest('button, a, input, textarea, select') ||
      (event.pointerType==='mouse' && event.button!==0)) return;
  swipeStart={
    x:event.clientX,y:event.clientY,id:event.pointerId,axis:null,
    threshold:swipeDistance(card.getBoundingClientRect().width),
    sampleX:event.clientX,sampleTime:event.timeStamp,
  };
});

window.addEventListener('pointermove',event=>{
  const gesture=swipeStart;
  if(gesture?.id!==event.pointerId) return;
  if(view!=='discover' || $('#modal').open) {clearSwipeGesture();return;}
  const dx=event.clientX-gesture.x;
  const dy=event.clientY-gesture.y;
  if(!gesture.axis) {
    if(Math.abs(dy)>=10 && Math.abs(dy)>Math.abs(dx)*1.15) {clearSwipeGesture();return;}
    if(Math.abs(dx)<10 || Math.abs(dx)<Math.abs(dy)*1.25) return;
    gesture.axis='horizontal';
    card.classList.add('swipe-dragging');
    card.setPointerCapture?.(event.pointerId);
  }
  if(event.timeStamp-gesture.sampleTime>75) {
    gesture.sampleX=gesture.lastX ?? gesture.x;
    gesture.sampleTime=gesture.lastTime ?? event.timeStamp;
  }
  gesture.lastX=event.clientX;
  gesture.lastTime=event.timeStamp;
  card.style.transform=`translateX(${dx*.78}px) rotate(${Math.max(-13,Math.min(13,dx/21))}deg)`;
  const stamp=card.querySelector('.swipe-stamp');
  if(!stamp) return;
  const ratio=Math.min(1,Math.abs(dx)/gesture.threshold);
  stamp.textContent=dx>0?'Einplanen':'Weiter';
  stamp.dataset.ready=String(ratio===1);
  stamp.dataset.direction=dx>0?'right':'left';
  stamp.style.opacity=ratio;
});

window.addEventListener('pointerup',event=>{
  const gesture=swipeStart;
  if(gesture?.id!==event.pointerId) return;
  const direction=swipeDirection(gesture,event.clientX,event.timeStamp);
  const commit=direction!==null && view==='discover' && !$('#modal').open;
  clearSwipeGesture(commit);
  if(commit && !swipe(direction)) card.style.transform='';
});
window.addEventListener('pointercancel',event=>{
  if(swipeStart?.id===event.pointerId) clearSwipeGesture();
});
card.addEventListener('lostpointercapture',event=>{
  if(event.target===card && swipeStart?.id===event.pointerId) clearSwipeGesture();
});
window.addEventListener('blur',()=>{if(swipeStart)clearSwipeGesture();});
document.addEventListener('keydown',event=>{
  if(event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented ||
      $('#modal').open || view!=='discover') return;
  const focused=document.activeElement;
  if(focused?.closest('input, select, textarea, button, a, [contenteditable="true"]') &&
      !focused.closest('.swipe-controls')) return;
  if(event.key==='ArrowRight'||event.key==='ArrowLeft') {
    event.preventDefault();
    swipe(event.key==='ArrowRight');
  }
});
// Cooking progress belongs to the planned meal, even if its day or portions change.
const cooking = storedRecord(state.cooking);
state.cooking = cooking;
const selectedCookMeals = new Map();

function cookProgressKey(mealKey, week = state.week) {
  return `${week}|${mealKey}`;
}

function clearCookProgress(mealKey, week = state.week) {
  delete cooking[cookProgressKey(mealKey, week)];
  if (selectedCookMeals.get(week) === mealKey) selectedCookMeals.delete(week);
}

function selectCookMeal(key) {
  selectedCookMeals.set(state.week, key);
}

function cookStep(meal, recipe) {
  const step = Number(cooking[cookProgressKey(meal.key)]);
  return Number.isInteger(step) ? Math.max(-1, Math.min(step, recipe.steps.length)) : -1;
}

function cookIngredientRows(recipe, people, step) {
  const entries = step < 0 ? Object.keys(recipe.ingredients) : COOK_GROUPS[recipe.id][step];
  return entries.map(entry => {
    const [name, amount = 1, unit] = typeof entry === 'string' ? [entry] : entry;
    if (Object.hasOwn(recipe.ingredients, name)) {
      const [label, measure] = INGREDIENTS[name];
      return `<li><span>${label}</span><strong>${fmt(recipe.ingredients[name] * amount * people)} ${measure}</strong></li>`;
    }
    const quantity = unit ? `${fmt(amount * people)} ${unit}` : typeof amount === 'string' ? amount : '';
    return `<li><span>${name}</span>${quantity ? `<strong>${quantity}</strong>` : ''}</li>`;
  }).join('');
}

function renderCook() {
  const content = $('#cook-content');
  const planned = meals().filter(meal => !isLeftover(meal)).sort((a, b) => a.day - b.day);
  if (!planned.length) {
    content.innerHTML = `<div class="empty cook-empty"><h2>Für diese Woche ist noch kein Gericht zum Kochen geplant.</h2>
      <button class="primary" data-view="week">Zum Wochenplan</button></div>`;
    return;
  }

  const selectedKey = selectedCookMeals.get(state.week);
  const mealIndex = planned.findIndex(meal => meal.key === selectedKey);
  const selectedIndex = mealIndex >= 0 ? mealIndex : 0;
  const meal = planned[selectedIndex];
  const recipe = recipeById(meal.id);
  const step = cookStep(meal, recipe);
  const total = recipe.steps.length;
  const overview = step === -1;
  const finished = step === total;
  const people = `${meal.people} ${meal.people === 1 ? 'Person' : 'Personen'}`;
  const options = planned.map((entry, index) =>
    `<option value="${index}" ${index === selectedIndex ? 'selected' : ''}>${days[entry.day]} · ${recipeById(entry.id).title}</option>`);
  const ingredients = finished ? '' : cookIngredientRows(recipe, meal.people, step);
  const ingredientHeading = overview ? 'cook-step-heading' : 'cook-ingredients-title';
  const ingredientList = ingredients ? `<section class="cook-ingredients" aria-labelledby="${ingredientHeading}">
    <h3 id="${ingredientHeading}" ${overview ? 'tabindex="-1"' : ''}>${overview ? `Zutaten für ${people}` : 'Für diesen Schritt'}</h3>
    <ul>${ingredients}</ul>
  </section>` : '';
  content.innerHTML = `<label class="field cook-picker">Gericht aus dem Wochenplan
      <select id="cook-meal">${options.join('')}</select></label>
    <article class="cook-card" aria-labelledby="cook-title">
      <p class="cook-meta">${days[meal.day]}, ${dateForDay(meal.day)} · ${people} · ${timeLabel(recipe)}${cuisineTag(recipe)}</p>
      <h2 id="cook-title">${recipe.title}</h2>
      ${recipePhotoImage(recipe,{className:"cook-photo"})}
      ${overview ? ingredientList : `<div class="cook-step">
        <progress value="${step}" max="${total}" aria-label="Abgeschlossene Kochschritte"></progress>
        <h3 id="cook-step-heading" tabindex="-1">${finished ? 'Fertig gekocht!' : `Schritt ${step + 1} von ${total}`}</h3>
        ${ingredientList}
        <p>${finished ? 'Guten Appetit!' : recipe.steps[step]}</p>${finished ? '' : timerControls(recipe.steps[step])}
      </div>`}
      <div class="routine-actions">${eatenButton(recipe.id)}<button class="cook-secondary" data-leftover="${meal.key}">Reste einplanen</button></div>
      <button type="button" class="cook-secondary" id="cook-ask">Remy fragen</button>
      <div class="cook-buttons cook-controls">
        ${overview ? '' : `<button class="cook-secondary" id="cook-prev">${step === 0 ? 'Zutatenübersicht' : 'Zurück'}</button>`}
        <button class="primary" id="cook-next">${overview ? 'Kochen starten' : finished ? 'Erneut kochen' : step === total - 1 ? 'Fertig' : 'Nächster Schritt'}</button>
      </div>
    </article>`;

  $('#cook-ask').onclick = () => openCookQuestion(recipe,meal.people,step);
  $('#cook-meal').onchange = event => {
    const selected = planned[Number(event.target.value)];
    if (!selected) return;
    selectCookMeal(selected.key);
    renderCook();
    $('#cook-meal').focus();
  };
  function changeStep(next) {
    cooking[cookProgressKey(meal.key)] = next;
    save();
    renderCook();
    $('#cook-step-heading').focus();
  }
  const customTimer = $('#cook-timer-custom');
  if (!overview && !finished && customTimer) customTimer.onsubmit = event => {
    event.preventDefault();
    startCookTimer(event.currentTarget.elements.minutes.valueAsNumber);
  };
  if (!overview) $('#cook-prev').onclick = () => changeStep(step - 1);
  $('#cook-next').onclick = () => changeStep(finished ? -1 : step + 1);
}

initOwnRecipes();
$('#own-recipes-open').onclick=openOwnRecipes;
$('#hidden-recipes-open').onclick=openHiddenRecipes;
initPlanner();
initRoutines();
$('#date-tag').textContent=today.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});render();

remyAccount.init();
