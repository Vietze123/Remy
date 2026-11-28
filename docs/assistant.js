const remyAssistantUrl = 'https://remy-assistent.nicolas-vietze.workers.dev/api/plan';
const assistantNormalize = text => text.toLocaleLowerCase('de').replaceAll('ß','ss')
  .normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();

function assistantIngredientIds(name) {
  const needle = assistantNormalize(name);
  if (!needle) return [];
  const aliases = {
    hackfleisch:['groundBeef','groundPork','groundMixed','turkey'],
    rind:['groundBeef','groundMixed','beefStrips'],
    schwein:['groundPork','groundMixed','porkTenderloin'],
  };
  return Object.hasOwn(aliases,needle) ? aliases[needle] : Object.keys(INGREDIENTS).filter(id =>
    assistantNormalize(INGREDIENTS[id][0]).includes(needle));
}

function assistantPlan(criteria) {
  const {meals:amount,people,maxMinutes,preferIngredients,excludeIngredients} = criteria;
  const bounded = (value,max) => Number.isInteger(value) && value >= 1 && value <= max;
  if ((amount !== null && !bounded(amount,7)) || (people !== null && !bounded(people,12)) ||
      (maxMinutes !== null && !bounded(maxMinutes,1440))) throw new Error('Bitte plane bis zu 7 Gerichte für bis zu 12 Personen.');
  const excluded = excludeIngredients.map(assistantIngredientIds);
  if (excluded.some(ids=>!ids.length)) throw new Error('Mindestens eine auszuschließende Zutat konnte Remy nicht zuordnen. Bitte formuliere den Wunsch genauer.');
  const preferred = preferIngredients.map(assistantIngredientIds);
  const candidates = RECIPES.filter(recipe =>
    recipe.kind !== 'snack' && dietFits(recipe) && advancedRecipeFits(recipe) && withinTimeFilter(recipe) &&
    (!criteria.vegetarian || recipe.vegetarian) && (!criteria.vegan || recipe.vegan) &&
    (maxMinutes === null || totalRecipeTime(recipe) <= maxMinutes) &&
    excluded.every(ids=>ids.every(id=>!Object.hasOwn(recipe.ingredients,id))));
  const freeDays = days.map((_,i)=>i).filter(day=>!meals().some(meal=>meal.day===day));
  const count = Math.min(amount ?? 5,freeDays.length,candidates.length);
  if (!count) throw new Error('Für diese Woche sind keine freien Tage oder passenden Gerichte verfügbar.');
  const servings = people ?? state.people;
  const remaining = Object.fromEntries(Object.keys(INGREDIENTS).map(id=>[id,inventoryAmount(id)]));
  for (const item of shoppingTotalsForAssistant(meals())) remaining[item.id] = Math.max(0,remaining[item.id]-item.needed);
  const unmatched = preferIngredients.filter((_,i)=>!preferred[i].some(id=>candidates.some(recipe=>Object.hasOwn(recipe.ingredients,id))));
  const plan = [];
  for (let i=0;i<count;i++) {
    const score = recipe => {
      const entries = Object.entries(recipe.ingredients);
      return preferred.filter(ids=>ids.some(id=>Object.hasOwn(recipe.ingredients,id))).length * 2 +
        entries.reduce((sum,[id,qty])=>sum+Math.min(1,remaining[id]/(qty*servings)),0)/entries.length;
    };
    candidates.sort((a,b)=>score(b)-score(a) || totalRecipeTime(a)-totalRecipeTime(b));
    const recipe = candidates.shift();
    plan.push({id:recipe.id,day:freeDays[i],people:servings});
    for (const [id,qty] of Object.entries(recipe.ingredients)) remaining[id] = Math.max(0,remaining[id]-qty*servings);
  }
  return {plan,unmatched,requested:amount ?? 5};
}

function shoppingTotalsForAssistant(entries) {
  const totals = new Map();
  for (const meal of entries) {
    if (isLeftover(meal)) continue;
    for (const [id,qty] of Object.entries(recipeById(meal.id).ingredients)) totals.set(id,(totals.get(id)??0)+qty*meal.people);
  }
  return [...totals].map(([id,needed])=>({id,needed}));
}

function openRemyAssistant() {
  const week = state.week;
  openModal(`<h2>KI-Planungsassistenz</h2>
    <form id="remy-assistant-form">
      <label class="field">Remy-Testpasswort<input type="password" name="token" autocomplete="off" required></label>
      <label class="field">Dein Planungswunsch<textarea name="wish" rows="4" maxlength="1200" required placeholder="Fünf Abendessen für zwei, bis 30 Minuten, gerne mit Brokkoli"></textarea></label>
      <p class="muted">Dein Wunsch wird über Cloudflare an OpenAI gesendet. Vorschläge gelten für freie Tage. Gluten und Laktose stellst du unter „Weitere Filter“ ein.</p>
      <button class="primary full-width">Plan vorschlagen</button>
    </form><div id="remy-assistant-result" aria-live="polite"></div>`);
  const form = $('#remy-assistant-form');
  const result = $('#remy-assistant-result');
  form.onsubmit = async event => {
    event.preventDefault();
    const button = form.querySelector('button');
    const {token,wish} = form.elements;
    button.disabled = true;
    result.textContent = 'Remy erstellt deinen Vorschlag …';
    try {
      const response = await fetch(remyAssistantUrl,{
        method:'POST',signal:AbortSignal.timeout(25000),
        headers:{'Content-Type':'application/json',Authorization:'Bearer '+token.value.trim()},
        body:JSON.stringify({wish:wish.value.trim()}),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Der Assistent ist gerade nicht erreichbar.');
      if (!form.isConnected || !$('#modal').open) return;
      const {plan,unmatched,requested} = assistantPlan(data.criteria);
      result.innerHTML = `<h3>Dein Wochenvorschlag</h3><ol>${plan.map(item=>
        `<li>${days[item.day]} · ${recipeById(item.id).title} · ${item.people} Personen</li>`).join('')}</ol>
        <p id="remy-plan-note" class="muted"></p>
        <button type="button" id="remy-plan-apply" class="primary">Plan übernehmen und Einkaufsliste öffnen</button>`;
      const notes = [];
      if (plan.length < requested) notes.push(`Für ${requested} gewünschte Gerichte sind hier ${plan.length} Vorschläge möglich.`);
      if (unmatched.length) notes.push('Keine passenden Rezepte für: '+unmatched.join(', ')+'.');
      $('#remy-plan-note').textContent = notes.join(' ');
      $('#remy-plan-apply').onclick = () => {
        if (state.week !== week || plan.some(item=>meals().some(meal=>meal.day===item.day))) {
          result.textContent = 'Der Wochenplan hat sich geändert. Bitte erstelle einen neuen Vorschlag.';
          return;
        }
        for (const item of plan) addRecipe(item.id,item.people,item.day);
        $('#modal').close();
        setView('shop');
      };
    } catch (error) {
      result.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  };
}

$('#remy-assistant-open').onclick = openRemyAssistant;
