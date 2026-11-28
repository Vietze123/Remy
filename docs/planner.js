const glutenIngredients = new Set(['pasta', 'tortilla', 'soy', 'noodles', 'bread', 'couscous', 'flour', 'biscuits', 'gochujang', 'fishSticks', 'whitePasta', 'gnocchi', 'bulgur', 'oats', 'breadcrumbs', 'oatDrink', 'spaetzleFresh', 'spaetzleDry', 'schupfnudeln', 'maultaschen', 'tortelloni', 'speltFlour', 'pearlBarley', 'wholeWheatFlour', 'ryeBread', 'worcesterSauce']);
const lactoseIngredients = new Set(['feta', 'parmesan', 'yogurt', 'cottage', 'mozzarella', 'cheddar', 'biscuits', 'milk', 'quark', 'skyr', 'creamCheese', 'sourCream', 'cremeFraiche', 'cream', 'butter', 'greekYogurt', 'maultaschen', 'tortelloni', 'ricotta', 'mascarpone', 'buttermilk', 'kefir', 'mozzarellaBuffalo', 'schupfnudeln']);
const pantryBasics = ['oil', 'salt', 'pepper'];
const upperLimits = new Set([4, 5, 7]);
const macroIndices = [0, 1, 2, 3];
const foods = [
  ['Banane', '120 g', 'banana', [107,1.3,24,0.4,0.1,15,3,0]],
  ['Laktosefreier Skyr', '200 g', 'skyrLF', [126,22,8,0.4,0.2,8,0,0.2]],
  ['Apfel', '170 g', 'apple', [88,0.4,20,0.3,0.1,18,4,0]],
  ['Walnüsse', '25 g', 'walnuts', [164,4,2,16,1.5,0.7,2,0]],
  ['Hart gekochte Eier', '2 Stück', 'egg', [156,13,1,11,3.3,1,0,0.3]],
  ['Karotte', '120 g', 'carrot', [49,1,8,0.3,0.1,6,3,0.2]],
].map(([title,portion,ingredient,nutrients]) => ({title,portion,nutrients,kind:'food',asset:`ingredient-${ingredient}.webp`,
  vegetarian:true,vegan:!['egg','skyrLF'].includes(ingredient),ingredients:{[ingredient]:1}}));

function intolerancesFit(recipe) {
  const keys = Object.keys(recipe.ingredients);
  return (!state.glutenFree || keys.every(key => !glutenIngredients.has(key))) &&
    (!state.lactoseFree || keys.every(key => !lactoseIngredients.has(key)));
}

function dietFits(recipe) {
  return (!state.vegan || recipe.vegan) && intolerancesFit(recipe);
}

function kindFits(recipe) {
  return state.recipeKind === 'all' || (recipe.kind || 'meal') === state.recipeKind;
}

function normalizeRecipeFilters(saved) {
  const validIngredients = ids => Array.isArray(ids)
    ? [...new Set(ids.filter(id => typeof id === 'string' && Object.hasOwn(INGREDIENTS,id)))]
    : [];
  const limit = value => Number.isFinite(value) && value >= 0 ? value : null;
  const exclude = validIngredients(saved?.exclude);
  return {
    include:validIngredients(saved?.include).filter(id => !exclude.includes(id)),
    exclude,
    maxKcal:limit(saved?.maxKcal),
    minProtein:limit(saved?.minProtein),
  };
}

function advancedRecipeFits(recipe) {
  const {include,exclude,maxKcal,minProtein} = state.advancedRecipeFilters;
  return (maxKcal === null || recipe.nutrients[0] <= maxKcal) &&
    (minProtein === null || recipe.nutrients[1] >= minProtein) &&
    include.every(id => Object.hasOwn(recipe.ingredients,id)) &&
    exclude.every(id => !Object.hasOwn(recipe.ingredients,id));
}

const surpriseLimit = 30;
let lastSurpriseId;
let useSurpriseFilters = true;
let snackPreferences = {flavor:'any',minutes:30,pantryOnly:false};
const savorySnacks = new Set([
  'eggs-carrots','hummus-sticks','cottage-toast','avocado-tomato-toast','yogurt-veggie-dip','egg-avocado-toast',
  'hummus-rice-cakes','roasted-chickpea-snack','radish-cottage','remy-snack-cheese-nachos','remy-snack-crispy-wedges',
  'remy-snack-tortilla-pizza','remy-snack-quesadilla','remy-snack-cucumber-hummus-bites','remy-snack-caprese-bites',
  'remy-snack-apple-cheddar','remy-snack-paprika-popcorn','remy-snack-mini-bean-tacos','remy-snack-cheese-toast','remy-snack-paprika-chickpeas',
]);

function snackFlavor(recipe) {
  return recipe.flavor || (savorySnacks.has(recipe.id) ? 'savory' : 'sweet');
}

function pantryCovers(recipe, portions) {
  return Object.entries(recipe.ingredients).every(([id,amount]) =>
    (state.includeBasics && pantryBasics.includes(id)) || inventoryAmount(id) >= amount * portions - 1e-8);
}

function eligibleSurpriseSnacks(respectFilters = true, preferences = {flavor:'any',minutes:30,pantryOnly:false}) {
  const limit = Math.min(surpriseLimit, preferences.minutes, respectFilters ? state.maxTime || surpriseLimit : surpriseLimit);
  return suggestedRecipes().filter(recipe => {
    if (recipe.kind !== 'snack' || !Number.isFinite(recipe.totalTime) || recipe.totalTime > limit || !intolerancesFit(recipe)) return false;
    const taste = snackFlavor(recipe);
    if (preferences.flavor !== 'any' && preferences.flavor !== taste) return false;
    if (preferences.pantryOnly && !pantryCovers(recipe,state.people)) return false;
    if (!respectFilters) return true;
    if (!dietFits(recipe) || !advancedRecipeFits(recipe)) return false;
    if (state.filter === 'quick') return recipe.totalTime < 30;
    if (state.filter === 'vegetarian') return recipe.vegetarian;
    if (state.filter === 'protein') return recipe.nutrients[1] >= 30;
    return true;
  });
}

function askSnackFilters() {
  openModal(`<h2>Snack-Überraschung</h2><p>Soll der Snack zu deinen aktuellen Filtern passen?</p>
    <p class="muted">Aktive Gluten- und Laktosefilter gelten immer. Der Snack ist in höchstens 30 Minuten fertig, inklusive Wartezeit.</p>
    <div class="planner-inputs"><label class="field">Geschmack<select id="snack-flavor">${[['any','Egal'],['sweet','Süß'],['savory','Herzhaft']].map(([value,label]) => `<option value="${value}" ${snackPreferences.flavor===value?'selected':''}>${label}</option>`).join('')}</select></label>
    <label class="field">Gesamtzeit<select id="snack-minutes">${[5,10,15,20,30].map(n => `<option value="${n}" ${snackPreferences.minutes===n?'selected':''}>Max. ${n} Minuten</option>`).join('')}</select></label></div>
    <label class="pref-choice"><input id="snack-stock" type="checkbox" ${snackPreferences.pantryOnly?'checked':''}>Nur aus meinen Vorräten</label>
    <p class="muted">Die Vorratsprüfung nutzt deine eingetragenen Mengen für ${state.people} ${state.people === 1 ? 'Portion' : 'Portionen'}.</p>
    <div class="planner-actions snack-filter-choice"><button class="primary" id="snack-match">Meine Filter berücksichtigen</button>
    <button class="cook-secondary" id="snack-open-choice">Auch außerhalb meiner Filter</button></div>`);
  const choose = useFilters => {
    snackPreferences = {flavor:$('#snack-flavor').value || 'any',minutes:Number($('#snack-minutes').value) || 30,pantryOnly:$('#snack-stock').checked === true};
    openSnackSurprise(useFilters);
  };
  $('#snack-match').onclick = () => choose(true);
  $('#snack-open-choice').onclick = () => choose(false);
}

function openSnackSurprise(respectFilters = useSurpriseFilters) {
  useSurpriseFilters = respectFilters;
  const snacks = eligibleSurpriseSnacks(respectFilters,snackPreferences);
  if (!snacks.length) {
    openModal(`<h2>Gerade kein passender Snack</h2><p>Für deine Auswahl gibt es momentan keinen passenden Snack bis 30 Minuten.</p>
      <div class="planner-actions">${respectFilters ? '<button class="primary" id="snack-open-choice">Auch außerhalb meiner Filter</button>' : ''}
      <button class="cook-secondary" id="surprise-options">Snack-Auswahl ändern</button>
      ${snackPreferences.pantryOnly ? '<button class="cook-secondary" data-stock-open="true">Vorräte bearbeiten</button>' : '<button class="cook-secondary" id="surprise-filters">Filter ansehen</button>'}</div>`);
    if (respectFilters) $('#snack-open-choice').onclick = () => openSnackSurprise(false);
    $('#surprise-options').onclick = askSnackFilters;
    if (!snackPreferences.pantryOnly) $('#surprise-filters').onclick = openRecipeFilters;
    return;
  }
  const choices = snacks.length === 1 ? snacks : snacks.filter(recipe => recipe.id !== lastSurpriseId);
  const selected = choices[Math.floor(Math.random() * choices.length)];
  lastSurpriseId = selected.id;
  plannerDetailBack = null;
  detail(selected.id, state.people, 'surprise');
}

function goalValue(index) {
  return state.goals[index] ?? NUTRIENTS[index][2];
}

function goalLabel() {
  return state.goals.some(value => value !== null) ? 'Anteil am Tageswert · eigener Zielwert, falls gesetzt' : 'Anteil an der EU-Tagesreferenz';
}

function nutrientPercent(index, value) {
  const goal = goalValue(index);
  return goal ? Math.round(value / goal * 100) : null;
}

function openRecipeFilters() {
  const draft = normalizeRecipeFilters(state.advancedRecipeFilters);
  openModal(`<h2>Rezepte filtern</h2><form id="recipe-filters-form">
    <fieldset class="planner-fieldset"><legend>Ernährung</legend>
    <label class="pref-choice"><input name="vegan" type="checkbox" ${state.vegan ? 'checked' : ''}>Vegan</label>
    <label class="pref-choice"><input name="gluten" type="checkbox" ${state.glutenFree ? 'checked' : ''}>Glutenfreie Zutaten</label>
    <label class="pref-choice"><input name="lactose" type="checkbox" ${state.lactoseFree ? 'checked' : ''}>Laktosefreie Zutaten</label>
    <p class="muted">Der Filter prüft die Rezeptzutaten. Prüfe bei verarbeiteten Produkten die Packung, bei Zöliakie auch mögliche Kreuzkontakte. Laktosefrei ist keine Filterung auf Milcheiweiß.</p></fieldset>
    <label class="field">Rezeptart<select name="kind">${[['all','Alle'],['meal','Hauptgerichte'],['snack','Snacks']].map(([key,label]) => `<option value="${key}" ${state.recipeKind === key ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
    <label class="field">Maximale Gesamtzeit<select name="time">${[0,10,15,20,25,30,45,60].map(n => `<option value="${n}" ${state.maxTime === n ? 'selected' : ''}>${n ? `${n} Minuten` : 'Keine Begrenzung'}</option>`).join('')}</select></label>
    <fieldset class="planner-fieldset"><legend>Zutaten und Nährwerte</legend>
      <div class="planner-inputs">
        <label class="field">Mit diesen Zutaten<select name="include" aria-describedby="recipe-include-list"></select></label>
        <label class="field">Ohne diese Zutaten<select name="exclude" aria-describedby="recipe-exclude-list"></select></label>
      </div>
      <div id="recipe-include-list" class="recipe-filter-chips" aria-label="Gewünschte Zutaten"></div>
      <div id="recipe-exclude-list" class="recipe-filter-chips" aria-label="Ausgeschlossene Zutaten"></div>
      <p class="muted">Alle gewünschten Zutaten müssen vorkommen. Der Filter prüft die aufgeführten Zutaten.</p>
      <div class="planner-inputs">
        <label class="field">Max. kcal pro Portion<input name="maxKcal" type="number" min="0" step="any" inputmode="decimal" value="${draft.maxKcal ?? ''}"></label>
        <label class="field">Min. Eiweiß pro Portion (g)<input name="minProtein" type="number" min="0" step="any" inputmode="decimal" value="${draft.minProtein ?? ''}"></label>
      </div>
      <button type="button" class="cook-secondary recipe-filter-clear" id="clear-advanced-filters">Zutaten und Nährwertgrenzen löschen</button>
    </fieldset>
    <button class="primary full-width" type="submit">Filter anwenden</button></form>`);
  const form = $('#recipe-filters-form');
  const fields = form.elements;
  const modes = ['include','exclude'];
  const ingredientKeys = [...new Set(RECIPES.flatMap(recipe => Object.keys(recipe.ingredients)))].sort((a,b) =>
    INGREDIENTS[a][0].localeCompare(INGREDIENTS[b][0],'de'));

  function renderIngredients() {
    for (const mode of modes) {
      const list = $(`#recipe-${mode}-list`);
      const chips = draft[mode].map(id => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'cook-secondary';
        const name = INGREDIENTS[id][0];
        button.textContent = `${mode === 'exclude' ? 'Ohne ' : ''}${name} ×`;
        button.setAttribute('aria-label',`${name}: ${mode === 'include' ? 'gewünschte' : 'ausgeschlossene'} Zutat entfernen`);
        button.onclick = () => {
          draft[mode] = draft[mode].filter(key => key !== id);
          renderIngredients();
          fields[mode].focus();
        };
        return button;
      });
      list.replaceChildren(...chips);
    }
  }

  for (const mode of modes) {
    const picker = fields[mode];
    picker.add(new Option('Zutat auswählen',''));
    for (const id of ingredientKeys) picker.add(new Option(INGREDIENTS[id][0],id));
    picker.onchange = () => {
      const id = picker.value;
      if (!id) return;
      const other = mode === 'include' ? 'exclude' : 'include';
      draft[other] = draft[other].filter(key => key !== id);
      if (!draft[mode].includes(id)) draft[mode].push(id);
      picker.value = '';
      renderIngredients();
    };
  }
  renderIngredients();
  $('#clear-advanced-filters').onclick = () => {
    draft.include = [];
    draft.exclude = [];
    fields.maxKcal.value = '';
    fields.minProtein.value = '';
    renderIngredients();
  };
  form.onsubmit = event => {
    event.preventDefault();
    state.vegan = fields.vegan.checked;
    state.glutenFree = fields.gluten.checked;
    state.lactoseFree = fields.lactose.checked;
    state.recipeKind = fields.kind.value;
    state.maxTime = Number(fields.time.value);
    state.advancedRecipeFilters = normalizeRecipeFilters({
      ...draft,maxKcal:fields.maxKcal.valueAsNumber,minProtein:fields.minProtein.valueAsNumber,
    });
    resetRecipeDeck();
    save();
    render();
    $('#modal').close();
  };
}

function openGoals() {
  openModal(`<h2>Persönliche Tageswerte</h2>
    <p class="muted">Eigene Werte erscheinen auf den Rezeptkarten und in den Rezeptdetails. Bei leeren Feldern gilt die EU-Referenz, sofern vorhanden.</p>
    <form id="goals-form"><div class="planner-inputs">${NUTRIENTS.map(([label,unit,reference],i) =>
      `<label class="field">${label} (${unit})<input name="goal-${i}" type="number" min="0.1" step="0.1" value="${state.goals[i] ?? ''}" ${reference ? `placeholder="EU: ${reference}"` : ''}></label>`).join('')}</div>
      <div class="planner-actions"><button type="button" class="cook-secondary" id="reset-goals">EU-Referenzen verwenden</button><button type="submit" class="primary">Speichern</button></div></form>`);
  $('#goals-form').onsubmit = event => {
    event.preventDefault();
    state.goals = NUTRIENTS.map((_,i) => {
      const value = event.currentTarget.elements[`goal-${i}`].valueAsNumber;
      return Number.isFinite(value) && value > 0 ? value : null;
    });
    save();
    render();
    openFitness();
  };
  $('#reset-goals').onclick = () => {
    state.goals = NUTRIENTS.map(() => null);
    save();
    render();
    openFitness();
  };
}

function fitScore(nutrients, remaining, focus) {
  let score = 0;
  remaining.forEach((target, i) => {
    if (target === null) return;
    const scale = Math.max(target, [100,10,15,8,4,10,5,1][i]);
    const excess = Math.max(0, nutrients[i] - target);
    const shortfall = upperLimits.has(i) ? 0 : Math.max(0, target - nutrients[i]);
    score += (i === focus ? 2.4 : 1) * (shortfall + excess * 1.7) / scale;
  });
  return score;
}

function fitnessMatches(remaining, kind, focus) {
  const options = [...suggestedRecipes(), ...foods];
  return options.filter(item => dietFits(item) && (kind === 'all' || (item.kind || 'meal') === kind) &&
    [...upperLimits].every(i => remaining[i] == null || item.nutrients[i] <= remaining[i] + 1e-8))
    .map(item => ({item,score:fitScore(item.nutrients, remaining, focus)}))
    .sort((a,b) => a.score - b.score).slice(0, 6);
}

function resultMacros(item) {
  return macroIndices.map(i => `${fmt(item.nutrients[i])} ${NUTRIENTS[i][1]}${i ? ` ${NUTRIENTS[i][0]}` : ''}`).join(' · ');
}

function fitnessResult(item, remaining) {
  const over = remaining.flatMap((value,i) => value !== null && item.nutrients[i] > value + .05
    ? [`${NUTRIENTS[i][0]} +${fmt(item.nutrients[i]-value)} ${NUTRIENTS[i][1]}`] : []);
  const category = item.portion || (item.kind === 'snack' ? 'Snack' : 'Hauptgericht');
  return `<article class="planner-result fitness-result">
    <img class="fitness-photo" src="${photo(item, 200)}" alt="" width="76" height="76" loading="lazy" decoding="async">
    <div class="fitness-result-body"><strong>${item.title}</strong><p>${category} · ${resultMacros(item)}</p>
      ${over.length ? `<p class="fit-over">Über deinem Restwert: ${over.join(' · ')}</p>` : ''}
      <div class="routine-actions">${item.id ? `<button class="cook-secondary" data-planner-recipe="${item.id}" data-planner-back="fitness">Rezept ansehen</button>` : ''}
      ${eatenButton(item.id || foodId(item))}</div>
    </div></article>`;
}

function saveFitnessInput(input) {
  const previous = state.dailyNutrition;
  const history = {...storedRecord(state.consumedNutritionHistory)};
  if (previous?.mode === 'consumed' && validDate(previous.date) && Array.isArray(previous.values) &&
      !Object.hasOwn(history,previous.date)) history[previous.date] = previous.values;
  if (input.mode === 'consumed') history[input.date] = input.values;
  state.consumedNutritionHistory = history;
  state.dailyNutrition = input;
  save();
}

function openFitness(modeOverride) {
  const date = iso(new Date());
  const saved = state.dailyNutrition;
  const tracked = eatenTotals(date);
  const hasTracked = eatenEntries(date).length > 0;
  let daily = saved?.date === date && Array.isArray(saved.values)
    ? {...saved, values:saved.values.map(value => Number.isFinite(value) && value >= 0 ? value : null)}
    : {mode:hasTracked ? 'consumed' : 'remaining',values:[],kind:'all',focus:-1};
  if (modeOverride === 'consumed' && daily.mode !== 'consumed') daily = {...daily,mode:'consumed',values:dailyManualIntake(date) ?? []};
  openModal(`<h2>Tagesziele & Fitness</h2><button class="cook-secondary" id="open-goals">Persönliche Tageswerte ändern</button>
    ${eatenSummary()}
    <form id="fitness-form"><label class="field">Was möchtest du eingeben?<select name="mode">
      <option value="remaining" ${daily.mode === 'remaining' ? 'selected' : ''}>Was heute noch fehlt</option>
      <option value="consumed" ${daily.mode === 'consumed' ? 'selected' : ''}>Aus meiner Tagesbilanz berechnen</option>
    </select></label><p class="muted" id="fitness-help"></p>
    <div class="planner-inputs">${NUTRIENTS.map(([label,unit],i) => `<label class="field">${label} (${unit})
      <input name="nutrient-${i}" type="number" min="0" step="0.1" value="${daily.values[i] ?? ''}" placeholder="Optional"></label>`).join('')}</div>
    <div class="planner-inputs"><label class="field">Vorschläge<select name="kind">${[['all','Alles'],['meal','Hauptgerichte'],['snack','Snacks'],['food','Einzelne Lebensmittel']].map(([k,l]) => `<option value="${k}" ${daily.kind === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    <label class="field">Schwerpunkt<select name="focus">${[[-1,'Ausgewogen'],[1,'Eiweiß'],[2,'Kohlenhydrate'],[6,'Ballaststoffe']].map(([k,l]) => `<option value="${k}" ${daily.focus === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
    <button class="primary full-width" type="submit">Vorschläge suchen</button></form><div id="fitness-results" class="planner-results" aria-live="polite"></div>`);
  $('#open-goals').onclick = openGoals;
  const form = $('#fitness-form');
  const fields = form.elements;
  function updateHelp() {
    $('#fitness-help').textContent = fields.mode.value === 'consumed'
      ? 'Mit „Gegessen“ erfasste Portionen zählen automatisch. Trage hier nur zusätzlich gegessene Mengen ein, damit nichts doppelt zählt.'
      : 'Trage deine bereits berechneten Restwerte ein. Die erfassten Portionen zieht Remy in diesem Modus nicht erneut ab.';
  }
  function showMatches(persist=false) {
    const mode = fields.mode.value;
    const values = NUTRIENTS.map((_,i) => {
      const value = fields[`nutrient-${i}`].valueAsNumber;
      return Number.isFinite(value) && value >= 0 ? value : null;
    });
    const remaining = mode === 'remaining' ? values : remainingFromEaten(values,tracked,hasTracked);
    const results = $('#fitness-results');
    const kind = fields.kind.value;
    const focus = Number(fields.focus.value);
    if (persist) saveFitnessInput({date,mode,values,kind,focus});
    if (!remaining.some((n,i) => n !== null && n > 0 && !upperLimits.has(i))) {
      results.innerHTML = '<p>Trage einen offenen Wert für Energie, Eiweiß, Kohlenhydrate, Fett oder Ballaststoffe ein. Für Ballaststoffe im Modus „schon gegessen“ brauchst du einen eigenen Tageswert.</p>';
      return;
    }
    const matches = fitnessMatches(remaining, kind, focus);
    const rest = remaining.flatMap((n,i) => n === null ? [] : [`${NUTRIENTS[i][0]} ${upperLimits.has(i) ? 'max. ' : ''}${fmt(n)} ${NUTRIENTS[i][1]}`]);
    results.innerHTML = `<h3>Deine offenen Werte</h3><p class="muted">${rest.join(' · ')}</p>
      ${matches.length ? '<h3>Vorschläge pro Portion</h3><p class="muted">Die Werte sind geschätzt. Abweichungen beziehen sich auf deine Eingabe. Deine Ernährungsfilter gelten auch hier.</p>' : '<p>Keine Treffer für diese Rezeptart, deine Ernährungsfilter und deine eingetragenen Obergrenzen.</p>'}
      ${matches.map(({item}) => fitnessResult(item,remaining)).join('')}`;
  }
  fields.mode.onchange = () => {
    updateHelp();
    for (let i = 0; i < NUTRIENTS.length; i++) fields[`nutrient-${i}`].value = fields.mode.value === 'consumed' ? dailyManualIntake(date)?.[i] ?? '' : '';
    $('#fitness-results').innerHTML = '';
  };
  updateHelp();
  form.onsubmit = event => { event.preventDefault(); showMatches(true); };
  if (daily.values.some(value => value !== null) || (hasTracked && daily.mode === 'consumed')) showMatches();
}

function pantryMatches(have) {
  const stapleSet = new Set(state.includeBasics ? pantryBasics : []);
  return suggestedRecipes().filter(dietFits).map(recipe => {
    const needed = Object.keys(recipe.ingredients).filter(id => !stapleSet.has(id));
    const matched = needed.filter(id => have.has(id)).length;
    const missing = needed.filter(id => !have.has(id));
    return {recipe,matched,missing,total:needed.length};
  }).filter(entry => entry.matched > 0)
    .sort((a,b) => a.missing.length - b.missing.length || b.matched - a.matched || a.recipe.time - b.recipe.time).slice(0, 8);
}

function openPantry() {
  const have = new Set(state.pantry);
  const names = Object.entries(INGREDIENTS).sort((a,b) => a[1][0].localeCompare(b[1][0],'de'));
  openModal(`<h2>Was hast du daheim?</h2><p class="muted">Markiere Zutaten für die Rezeptvorschläge. Eingetragene Mengen zieht Remy von der Einkaufsliste ab und prüft sie für die Snack-Überraschung.</p>
    <button type="button" class="cook-secondary" id="pantry-photo">Kühlschrankfoto auswerten</button>
    <label class="field">Zutaten suchen<input id="pantry-search" type="search" placeholder="z. B. Tomaten"></label>
    <div class="pantry-list" id="pantry-options">${names.map(([id,[label,unit]]) =>
      `<div class="pantry-row"><label><input type="checkbox" value="${id}" ${have.has(id) ? 'checked' : ''}>${label}</label>
      <label><input type="number" min="0" step="0.01" inputmode="decimal" data-stock-id="${id}" aria-label="${label}, Vorrat in ${unit}" value="${inventoryAmount(id)||''}" placeholder="0"> ${unit}</label></div>`).join('')}</div>
    <label class="pref-choice"><input id="pantry-basics" type="checkbox" ${state.includeBasics ? 'checked' : ''}>Öl, Salz und Pfeffer als vorhanden zählen</label>
    <div class="planner-actions"><button class="cook-secondary" id="pantry-clear">Auswahl leeren</button><button class="primary" id="pantry-find">Rezepte finden</button></div>
    <div id="pantry-results" class="planner-results" aria-live="polite"></div>`);
  $('#pantry-photo').onclick = openPantryPhoto;
  const list = $('#pantry-options');
  const normalize = value => value.toLocaleLowerCase('de').replaceAll('ß','ss').normalize('NFD').replace(/\p{Diacritic}/gu,'');
  $('#pantry-search').oninput = event => {
    const query = normalize(event.target.value.trim());
    for (const row of list.children) {
      const id=row.querySelector('[data-stock-id]').dataset.stockId;
      row.hidden=!normalize(row.textContent+' '+(ingredientAliases[id]??'')).includes(query);
    }
  };
  function showMatches() {
    const results = $('#pantry-results');
    if (!have.size) { results.innerHTML = '<p>Wähle mindestens eine Zutat aus.</p>'; return; }
    const matches = pantryMatches(have);
    results.innerHTML = matches.length ? `<h3>Passende Rezepte</h3>${matches.map(({recipe,matched,missing,total}) =>
      `<article class="planner-result"><strong>${recipe.title}</strong><p>${matched} von ${total} Zutaten vorhanden · ${recipe.time} Min.</p>
        <p>${missing.length ? `Fehlt: ${missing.map(id => INGREDIENTS[id][0]).join(', ')}` : 'Alle Zutaten vorhanden'}</p>
        <button class="cook-secondary" data-planner-recipe="${recipe.id}" data-planner-back="pantry">Rezept ansehen</button></article>`).join('')}`
      : '<p>Kein passendes Rezept mit deinen Zutaten und Ernährungsfiltern gefunden.</p>';
  }
  list.onchange = event => {
    const input = event.target;
    if (input.dataset.stockId) {
      const id = input.dataset.stockId;
      setInventoryAmount(id,Math.max(0,input.valueAsNumber || 0));
      if (inventoryAmount(id)) {
        have.add(id);
        input.closest('.pantry-row').querySelector('[type=checkbox]').checked = true;
      }
    } else if (input.checked) have.add(input.value);
    else {
      have.delete(input.value);
      setInventoryAmount(input.value,0);
      input.closest('.pantry-row').querySelector('[data-stock-id]').value = '';
    }
    state.pantry = [...have];
    save();
    if (view === 'shop') renderShop();
    $('#pantry-results').innerHTML = '';
  };
  $('#pantry-basics').onchange = event => {
    state.includeBasics = event.target.checked;
    save();
    $('#pantry-results').innerHTML = '';
  };
  $('#pantry-find').onclick = showMatches;
  $('#pantry-clear').onclick = () => {
    for (const id of Object.keys(state.inventory)) setInventoryAmount(id,0);
    state.pantry = []; save(); if (view === 'shop') renderShop(); openPantry();
  };
  if (have.size) showMatches();
}

function plannerFilterSummary() {
  const count = available().length;
  const {include,exclude,maxKcal,minProtein} = state.advancedRecipeFilters;
  const filters = [
    [state.filter !== 'all' && ({vegetarian:'Vegetarisch',quick:'Unter 30 Min.',protein:'Proteinreich'}[state.filter]),()=>{state.filter='all';}],
    [state.glutenFree && 'Glutenfrei',()=>{state.glutenFree=false;}],
    [state.lactoseFree && 'Laktosefrei',()=>{state.lactoseFree=false;}],
    [state.vegan && 'Vegan',()=>{state.vegan=false;}],
    [state.recipeKind === 'snack' && 'Nur Snacks',()=>{state.recipeKind='all';}],
    [state.recipeKind === 'meal' && 'Nur Hauptgerichte',()=>{state.recipeKind='all';}],
    [state.maxTime > 0 && `Bis ${state.maxTime} Min.`,()=>{state.maxTime=0;}],
    [include.length > 0 && 'Mit ausgewählten Zutaten',()=>{state.advancedRecipeFilters.include=[];}],
    [exclude.length > 0 && 'Ohne ausgewählte Zutaten',()=>{state.advancedRecipeFilters.exclude=[];}],
    [maxKcal !== null && `Bis ${fmt(maxKcal)} kcal`,()=>{state.advancedRecipeFilters.maxKcal=null;}],
    [minProtein !== null && `Ab ${fmt(minProtein)} g Eiweiß`,()=>{state.advancedRecipeFilters.minProtein=null;}],
  ].filter(([label])=>label);
  $('#catalog-count').textContent = `${count} von ${RECIPES.length} Rezepten`;
  const active = $('#discover-active-filters');
  active.innerHTML = filters.map(([label],i)=>`<button type="button" class="cook-secondary" data-filter-clear="${i}" aria-label="Filter ${label} entfernen">${label} <span aria-hidden="true">×</span></button>`).join('');
  active.onclick = event => {
    const chip = event.target.closest('[data-filter-clear]');
    if (!chip) return;
    filters[Number(chip.dataset.filterClear)][1]();
    resetRecipeDeck();
    save();
    render();
    (active.querySelector('button') ?? $('#filter-settings')).focus();
  };
}

let plannerDetailBack = null;
function initPlanner() {
  state.goals = NUTRIENTS.map((_,i) => Number.isFinite(state.goals?.[i]) && state.goals[i] > 0 ? state.goals[i] : null);
  state.pantry = Array.isArray(state.pantry) ? state.pantry.filter(id => Object.hasOwn(INGREDIENTS,id)) : [];
  state.includeBasics ??= true;
  state.recipeKind = ['meal','snack'].includes(state.recipeKind) ? state.recipeKind : 'all';
  state.advancedRecipeFilters = normalizeRecipeFilters(state.advancedRecipeFilters);
  $('#filter-settings').onclick = openRecipeFilters;
  $('#fitness-open').onclick = openFitness;
  $('#pantry-open').onclick = openPantry;
  $('#snack-surprise').onclick = askSnackFilters;
  $('#modal').addEventListener('close', () => { plannerDetailBack = null; });
  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-planner-recipe],button[data-planner-return],button[data-snack-again]');
    if (!button) return;
    if (button.dataset.snackAgain) { openSnackSurprise(); return; }
    if (button.dataset.plannerReturn) {
      const goBack = plannerDetailBack;
      plannerDetailBack = null;
      goBack?.();
      return;
    }
    plannerDetailBack = {pantry:openPantry,fitness:openFitness,favorites:openFavorites}[button.dataset.plannerBack] || null;
    detail(button.dataset.plannerRecipe, button.dataset.plannerBack === 'fitness' ? 1 : state.people);
  });
}
