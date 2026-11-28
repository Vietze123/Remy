function validOwnRecipe(input) {
  return input && typeof input.title === 'string' && input.title.trim().length > 0 && input.title.length <= 100 &&
    Number.isInteger(input.time) && input.time >= 1 && input.time <= 1440 &&
    Array.isArray(input.steps) && input.steps.length > 0 && input.steps.length <= 30 &&
    input.steps.every(step => typeof step === 'string' && step.trim() && step.length <= 500) &&
    Array.isArray(input.ingredients) && input.ingredients.length > 0 && input.ingredients.length <= 40 &&
    input.ingredients.every(item => Array.isArray(item) && Object.hasOwn(INGREDIENTS,item[0]) && Number.isFinite(item[1]) && item[1] > 0 && item[1] <= 10000);
}

function registerOwnRecipe(id,draft) {
  const ingredients = {};
  for (const [key,amount] of draft.ingredients) ingredients[key] = (ingredients[key] ?? 0) + amount;
  const safe = value => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  recipeIndex.set(id,{
    id,title:safe(draft.title),steps:draft.steps.map(safe),time:draft.time,ingredients,
    kind:'meal',vegetarian:false,vegan:false,description:'Eigenes Rezept',
    asset:'remy.webp',sharedPhoto:true,nutrients:draft.nutrients,
  });
  COOK_GROUPS[id] = draft.steps.map(()=>[]);
}

function ownNutrition(values) {
  return NUTRIENTS.map((_,i)=>Number.isFinite(values?.[i]) && values[i]>=0 && values[i]<=10000 ? values[i] : null);
}

function readOwnIngredients(rows) {
  return [...rows.children].map(row=>[row.querySelector('select').value,row.querySelector('input').valueAsNumber]);
}

function estimateOwnNutrition(ingredients) {
  const amounts = Object.create(null);
  for (const [index,[key,amount]] of ingredients.entries()) {
    if (!Object.hasOwn(INGREDIENTS,key)) throw new Error(`Bitte wähle die Zutat in Zeile ${index+1} aus.`);
    const [label,unit] = INGREDIENTS[key];
    if (!Number.isFinite(amount) || amount < 0.0001 || amount > 10000) {
      throw new Error(`Welche Menge pro Portion verwendest du für ${label} (${unit})?`);
    }
    if (!Object.hasOwn(expansionNutrition,key) || (!['g','ml'].includes(unit) && !Object.hasOwn(unitWeights,key))) {
      throw new Error(`Für ${label} fehlen hinterlegte Nährwerte oder ein Stückgewicht. Bitte trage die Nährwerte des Rezepts manuell ein.`);
    }
    amounts[key] = (amounts[key] ?? 0) + amount;
  }
  if (!ingredients.length) throw new Error('Füge zuerst mindestens eine Zutat hinzu.');
  const totals = estimateExpansionNutrition(amounts);
  if (totals.some(value=>!Number.isFinite(value) || value>10000)) {
    throw new Error('Die berechneten Werte sind zu hoch. Bitte prüfe die Mengen pro Portion.');
  }
  return totals;
}

function openOwnRecipes() {
  openModal(`<h2>Meine Rezepte</h2><button class="primary" id="own-new">Rezept hinzufügen</button>
    <div id="own-list"></div>`);
  $('#own-new').onclick=()=>editOwnRecipe();
  const list=$('#own-list');
  for (const [id,recipe] of Object.entries(state.ownRecipes)) {
    const row=document.createElement('p');
    for (const [label,action] of [[recipe.title,()=>detail(id)],[ 'Bearbeiten',()=>editOwnRecipe(id)]]) {
      const button=document.createElement('button');
      button.type='button';button.className='cook-secondary';button.textContent=label;button.onclick=action;
      row.append(button);
    }
    list.append(row);
  }
}

function editOwnRecipe(id,template) {
  const recipe=state.ownRecipes[id] ?? template;
  openModal(`<h2>${id?'Rezept bearbeiten':'Eigenes Rezept hinzufügen'}</h2>
    <form id="own-form" autocomplete="off">
      <details>
        <summary>Rezeptentwurf mit KI</summary>
        <p class="muted">Nur der eingegebene Rezepttext und die verfügbaren Zutaten werden an den KI-Dienst gesendet. Prüfe Mengen und Schritte vor dem Speichern.</p>
        <label class="field">Remy-Testpasswort<input name="draft-token" type="password" autocomplete="off"></label>
        <label class="field">Rezeptidee oder Rezepttext<textarea name="draft-wish" rows="4" maxlength="1200"></textarea></label>
        <button type="button" id="own-ai" class="cook-secondary">KI-Entwurf erstellen</button>
      </details>
      <label class="field">Rezeptname<input name="title" maxlength="100" required></label>
      <label class="field">Gesamtzeit in Minuten<input name="time" type="number" min="1" max="1440" required></label>
      <fieldset class="planner-fieldset"><legend>Zutaten pro Portion</legend><div id="own-ingredients"></div>
        <button type="button" id="own-add-ingredient" class="cook-secondary">Zutat hinzufügen</button>
      </fieldset>
      <label class="field">Zubereitung · ein Schritt pro Zeile<textarea name="steps" rows="5" maxlength="15030" required></textarea></label>
      <fieldset class="planner-fieldset"><legend>Nährwerte pro Portion</legend><div class="planner-inputs">
        ${NUTRIENTS.map(([label,unit],i)=>`<label class="field">${label} (${unit})<input name="nutrient-${i}" type="number" min="0" max="10000" step="any"></label>`).join('')}
      </div>
        <button type="button" id="own-estimate" class="cook-secondary">Nährwerte schätzen</button>
        <p class="muted">Remy rechnet mit hinterlegten Richtwerten pro Zutat und durchschnittlichen Stückgewichten. Du kannst alle Werte anpassen.</p>
        <p id="own-nutrition-message" role="status"></p>
      </fieldset>
      <p id="own-message" role="status"></p>
      <button class="primary full-width">Rezept speichern</button>
      <button type="button" id="own-back" class="cook-secondary">Meine Rezepte</button>
    </form>`);
  const form=$('#own-form');
  const rows=$('#own-ingredients');
  const keys=Object.keys(INGREDIENTS).sort((a,b)=>INGREDIENTS[a][0].localeCompare(INGREDIENTS[b][0],'de'));
  function ingredientRow(id,qty,unmatched='') {
    const row=document.createElement('div');
    row.className='planner-inputs';
    row.innerHTML='<label class="field">Zutat<select required></select></label><label class="field">Menge<input type="number" min="0.0001" max="10000" step="any" required></label><button type="button" class="cook-secondary">Zutat entfernen</button>';
    const select=row.querySelector('select');
    select.add(new Option('Bitte auswählen',''));
    for(const key of keys) select.add(new Option(INGREDIENTS[key][0]+' · '+INGREDIENTS[key][1],key));
    select.value=id ?? '';
    if (!id && unmatched) select.options[0].textContent='Zuordnen: '+unmatched;
    row.querySelector('input').value=qty ?? '';
    row.querySelector('button').onclick=()=>row.remove();
    rows.append(row);
  }
  $('#own-add-ingredient').onclick=()=>{if(rows.children.length<40)ingredientRow();};
  $('#own-back').onclick=openOwnRecipes;
  form.elements.title.value=recipe?.title ?? '';
  form.elements.time.value=recipe?.time ?? '';
  form.elements.steps.value=recipe?.steps.join('\n') ?? '';
  for (const [key,qty,name] of recipe?.ingredients ?? [[null,null]]) ingredientRow(key,qty,name);
  ownNutrition(recipe?.nutrients).forEach((value,i)=>{form.elements['nutrient-'+i].value=value ?? '';});
  const nutritionMessage=$('#own-nutrition-message');
  let estimatedIngredients;
  function checkEstimate() {
    if (!estimatedIngredients) return;
    nutritionMessage.textContent=JSON.stringify(readOwnIngredients(rows))===estimatedIngredients
      ? 'Geschätzte Nährwerte pro Portion übernommen.'
      : 'Zutaten oder Mengen wurden geändert. Bitte prüfe die Nährwerte oder berechne sie erneut.';
  }
  rows.addEventListener('input',checkEstimate);
  rows.addEventListener('click',checkEstimate);
  $('#own-add-ingredient').addEventListener('click',checkEstimate);
  $('#own-estimate').onclick=()=>{
    const ingredients=readOwnIngredients(rows);
    try {
      const totals=estimateOwnNutrition(ingredients);
      const fields=NUTRIENTS.map((_,i)=>form.elements['nutrient-'+i]);
      if (fields.some(field=>field.value!=='')) {
        if (!confirm('Eingetragene Nährwerte durch die Schätzung ersetzen?')) return;
      }
      fields.forEach((field,i)=>{field.value=totals[i];});
      estimatedIngredients=JSON.stringify(ingredients);
      checkEstimate();
    } catch(error) {
      nutritionMessage.textContent=error.message;
    }
  };
  $('#own-ai').onclick=async event=>{
    const button=event.currentTarget;
    const message=$('#own-message');
    const token=form.elements['draft-token'].value.trim();
    const wish=form.elements['draft-wish'].value.trim();
    if (!token || !wish) {message.textContent='Bitte gib dein Testpasswort und einen Rezepttext ein.';return;}
    if ((form.elements.title.value || form.elements.steps.value || [...rows.querySelectorAll('select')].some(select=>select.value)) &&
      !confirm('Name, Zeit, Zutaten und Schritte durch den KI-Entwurf ersetzen?')) return;
    button.disabled=true;
    message.textContent='Remy erstellt den Rezeptentwurf …';
    try {
      const catalog=keys.map(key=>[key,...INGREDIENTS[key].slice(0,2)].join('|')).join('\n');
      const response=await fetch(new URL('/api/recipe',remyAssistantUrl),{
        method:'POST',signal:AbortSignal.timeout(25000),headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
        body:JSON.stringify({wish,catalog}),
      });
      if (response.status===404) throw new Error('Der KI-Rezeptdienst muss noch auf Cloudflare aktualisiert werden.');
      const data=await response.json();
      if (!response.ok) throw new Error(data.error || 'Der KI-Entwurf konnte nicht erstellt werden.');
      if (!form.isConnected) return;
      const draft=data.recipe;
      form.elements.title.value=String(draft.title ?? '').slice(0,100);
      form.elements.time.value=draft.time ?? '';
      form.elements.steps.value=draft.steps.slice(0,30).map(step=>String(step).slice(0,500)).join('\n');
      rows.replaceChildren();
      for (const item of draft.ingredients.slice(0,40)) {
        ingredientRow(item.id && Object.hasOwn(INGREDIENTS,item.id) ? item.id : null,item.amount,item.name);
      }
      if (!rows.children.length) ingredientRow();
      checkEstimate();
      message.textContent='Entwurf erstellt. Prüfe die Angaben und ergänze fehlende Mengen oder Zutaten.';
    } catch(error) {
      message.textContent=error.message;
    } finally {
      button.disabled=false;
    }
  };
  form.onsubmit=event=>{
    event.preventDefault();
    const draft={
      title:form.elements.title.value.trim(),
      time:form.elements.time.valueAsNumber,
      steps:form.elements.steps.value.split(/\r?\n/).map(text=>text.trim()).filter(Boolean),
      ingredients:readOwnIngredients(rows),
      nutrients:ownNutrition(NUTRIENTS.map((_,i)=>form.elements['nutrient-'+i].valueAsNumber)),
    };
    if (!validOwnRecipe(draft)) {$('#own-message').textContent='Bitte prüfe den Namen, die Zutaten und die Zubereitungsschritte.';return;}
    const key=id ?? 'own-'+crypto.randomUUID();
    state.ownRecipes[key]=draft;
    registerOwnRecipe(key,draft);
    save();
    render();
    openOwnRecipes();
  };
}

function initOwnRecipes() {
  state.ownRecipes=Object.fromEntries(Object.entries(storedRecord(state.ownRecipes))
    .filter(([id,recipe])=>/^own-[a-f0-9-]{36}$/.test(id)&&validOwnRecipe(recipe)));
  for (const [id,draft] of Object.entries(state.ownRecipes)) {
    draft.nutrients=ownNutrition(draft.nutrients);
    registerOwnRecipe(id,draft);
  }
}
