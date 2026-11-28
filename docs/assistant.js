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
  if (Object.hasOwn(aliases,needle)) return aliases[needle];
  const keys=Object.keys(INGREDIENTS);
  const exact=keys.filter(id=>assistantNormalize(INGREDIENTS[id][0])===needle ||
    ingredientAliases[id]?.split(';').some(alias=>assistantNormalize(alias)===needle));
  return exact.length ? exact : keys.filter(id=>assistantNormalize(INGREDIENTS[id][0]).includes(needle));
}

function assistantPlan(criteria,{fromDate,stock={}}={}) {
  const {meals:amount,people,maxMinutes,preferIngredients,excludeIngredients} = criteria;
  const bounded = (value,max) => Number.isInteger(value) && value >= 1 && value <= max;
  if ((amount !== null && !bounded(amount,7)) || (people !== null && !bounded(people,12)) ||
      (maxMinutes !== null && !bounded(maxMinutes,1440))) throw new Error('Bitte plane bis zu 7 Gerichte für bis zu 12 Personen.');
  const excluded = excludeIngredients.map(assistantIngredientIds);
  if (excluded.some(ids=>!ids.length)) throw new Error('Mindestens eine auszuschließende Zutat konnte Remy nicht zuordnen. Bitte formuliere den Wunsch genauer.');
  const preferred = preferIngredients.map(assistantIngredientIds);
  const candidates = suggestedRecipes().filter(recipe =>
    recipe.kind !== 'snack' && dietFits(recipe) && advancedRecipeFits(recipe) && withinTimeFilter(recipe) &&
    (!criteria.vegetarian || recipe.vegetarian) && (!criteria.vegan || recipe.vegan) &&
    (maxMinutes === null || totalRecipeTime(recipe) <= maxMinutes) &&
    excluded.every(ids=>ids.every(id=>!Object.hasOwn(recipe.ingredients,id))));
  const freeDays = days.map((_,i)=>i).filter(day=>(!fromDate || dateInWeek(state.week,day)>=fromDate) && !meals().some(meal=>meal.day===day));
  const count = Math.min(amount ?? 5,freeDays.length,candidates.length);
  if (!count) throw new Error('Für diese Woche sind keine freien Tage oder passenden Gerichte verfügbar.');
  const servings = people ?? state.people;
  const remaining = Object.fromEntries(Object.keys(INGREDIENTS).map(id=>[id,stock[id] ?? inventoryAmount(id)]));
  for (const item of shoppingTotalsForAssistant(meals())) remaining[item.id] = Math.max(0,remaining[item.id]-item.needed);
  const unmatched = preferIngredients.filter((_,i)=>!preferred[i].some(id=>candidates.some(recipe=>Object.hasOwn(recipe.ingredients,id))));
  const plan = [];
  for (let i=0;i<count;i++) {
    const score = recipe => {
      const entries = Object.entries(recipe.ingredients);
      return preferred.filter(ids=>ids.some(id=>Object.hasOwn(recipe.ingredients,id) &&
        (!fromDate || (!Object.hasOwn(stock,id) && !inventoryAmount(id)) || remaining[id]>0))).length * 2 +
        entries.reduce((sum,[id,qty])=>sum+Math.min(1,remaining[id]/(qty*servings)),0)/entries.length;
    };
    candidates.sort((a,b)=>score(b)-score(a) || totalRecipeTime(a)-totalRecipeTime(b));
    const recipe = candidates.shift();
    if (fromDate && !score(recipe)) break;
    plan.push({id:recipe.id,day:freeDays[i],people:servings});
    for (const [id,qty] of Object.entries(recipe.ingredients)) remaining[id] = Math.max(0,remaining[id]-qty*servings);
  }
  if (!plan.length) throw new Error('Für diese Vorräte sind unter den aktuellen Filtern keine passenden Gerichte verfügbar.');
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
      <p class="muted" data-remy-quota role="status"></p>
      <label class="field">Dein Planungswunsch<textarea name="wish" rows="4" maxlength="1200" required placeholder="Fünf Abendessen für zwei, bis 30 Minuten, gerne mit Brokkoli"></textarea></label>
      <p class="muted">Dein Wunsch wird über Cloudflare an OpenAI gesendet. Vorschläge gelten für freie Tage. Gluten und Laktose stellst du unter „Weitere Filter“ ein.</p>
      <button class="primary full-width">Plan vorschlagen</button>
    </form><div id="remy-assistant-result" aria-live="polite"></div>`);
  const form = $('#remy-assistant-form');
  refreshRemyQuota(form.querySelector('[data-remy-quota]'));
  const result = $('#remy-assistant-result');
  form.onsubmit = async event => {
    event.preventDefault();
    const button = form.querySelector('button');
    const {wish} = form.elements;
    button.disabled = true;
    result.textContent = 'Remy erstellt deinen Vorschlag …';
    try {
      const data=await askRemy('plan',{wish:wish.value.trim()});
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

function showRemyQuota(target,data) {
  if (!target || !Number.isInteger(data.remaining)) return;
  target.textContent=data.sharedAvailable===false
    ? 'Das gemeinsame KI-Kontingent ist für heute aufgebraucht.'
    : `Heute noch ${data.remaining} von ${data.dailyLimit} KI-Anfragen verfügbar.`;
}

async function refreshRemyQuota(target) {
  if (!target) return;
  if (!remyAccount.aiToken()) {
    target.textContent='Melde dich bei Remy an, um die KI zu nutzen.';
    return;
  }
  try {
    const quota=await remyAccount.aiQuota();
    if(target.isConnected) showRemyQuota(target,quota);
  } catch(error) {
    if(target.isConnected) target.textContent=error.message;
  }
}

async function askRemy(route,payload) {
  const token=remyAccount.aiToken();
  if (!token) throw new Error('Melde dich bei Remy an, um die KI zu nutzen.');
  const quota=$('#modal-content [data-remy-quota]');
  const response = await fetch(new URL('/api/'+route,remyAssistantUrl), {
    method:'POST', signal:AbortSignal.timeout(45000),
    headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:JSON.stringify(payload),
  });
  if (response.status===404) throw new Error('Der Cloudflare-Worker muss für diese Funktion aktualisiert werden.');
  const data = await response.json();
  showRemyQuota(quota,data);
  if (!response.ok) throw new Error(data.error || 'Remy ist gerade nicht erreichbar.');
  return data;
}

function remyForm({title,fields,action,notice,back,run}) {
  openModal(`<h2>${title}</h2><form id="remy-feature">
    ${fields}<p class="muted" data-remy-quota role="status"></p>
    <p class="muted">${notice}</p><button class="primary" type="submit">${action}</button>
    ${back?'<button type="button" class="cook-secondary" id="remy-feature-back">Zurück</button>':''}
    </form><p id="remy-feature-status" role="status"></p><div id="remy-feature-result"></div>`);
  const form=$('#remy-feature');
  refreshRemyQuota(form.querySelector('[data-remy-quota]'));
  const status=$('#remy-feature-status');
  const result=$('#remy-feature-result');
  const active=()=>form.isConnected && $('#modal').open;
  if (back) $('#remy-feature-back').onclick=back;
  form.onsubmit=async event=>{
    event.preventDefault();
    const button=form.querySelector('[type=submit]');
    if (!remyAccount.aiToken()) {status.textContent='Melde dich bei Remy an, um die KI zu nutzen.';return;}
    button.disabled=true;
    status.textContent='Remy arbeitet an deinem Vorschlag …';
    result.replaceChildren();
    try {
      const show=await run(form.elements);
      if (active()) {
        status.textContent='';
        show(result);
      }
    } catch(error) {
      if (active()) status.textContent=error.name==='TimeoutError' ? 'Die Anfrage hat zu lange gedauert. Bitte versuche es erneut.' : error.message;
    } finally {
      button.disabled=false;
    }
  };
}

function remyCatalog() {
  return Object.entries(INGREDIENTS).map(([id,[name,unit]])=>
    [id,name,unit,...(ingredientAliases[id]?[ingredientAliases[id]]:[])].join('|')).join('\n');
}

function remyButton(container,label,action) {
  const button=document.createElement('button');
  button.type='button';
  button.className='cook-secondary';
  button.textContent=label;
  button.onclick=action;
  container.append(button);
}

function remyNote(container,text) {
  const paragraph=document.createElement('p');
  paragraph.textContent=text;
  container.append(paragraph);
}

async function remyPhotoData(file) {
  if (!file || file.size>20*1024*1024 || !['image/jpeg','image/png','image/webp','image/heic','image/heif'].includes(file.type)) {
    throw new Error('Bitte wähle ein Foto im JPEG-, PNG-, WebP- oder HEIC-Format bis 20 MB.');
  }
  let image;
  try {
    image=await createImageBitmap(file);
  } catch {
    throw new Error('Das Foto konnte nicht geöffnet werden. Wähle ein JPEG oder PNG.');
  }
  try {
    const canvas=document.createElement('canvas');
    const scale=Math.min(1,1280/Math.max(image.width,image.height));
    canvas.width=Math.max(1,Math.round(image.width*scale));
    canvas.height=Math.max(1,Math.round(image.height*scale));
    canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
    return canvas.toDataURL('image/jpeg',0.78);
  } finally {
    image.close();
  }
}

function reviewRemyStock(container,items,label,apply) {
  if (!items.length) {
    remyNote(container,'Remy hat keine Lebensmittel erkannt. Du kannst deine Vorräte manuell eintragen.');
    if (!apply) remyButton(container,'Vorräte bearbeiten',openPantry);
    return;
  }
  const review=document.createElement('form');
  const names=Object.keys(INGREDIENTS).sort((a,b)=>INGREDIENTS[a][0].localeCompare(INGREDIENTS[b][0],'de'));
  const entries=items.slice(0,30).map(item=>{
    const row=document.createElement('fieldset');
    row.className='planner-fieldset';
    row.innerHTML='<legend></legend><label class="field">Zutat<select></select></label><label class="field"><span>Gesamtmenge im Vorrat</span><input type="number" min="0.01" max="10000" step="any" inputmode="decimal"></label>';
    row.querySelector('legend').textContent=String(item.name).slice(0,100);
    const select=row.querySelector('select');
    const input=row.querySelector('input');
    const caption=row.querySelector('span');
    select.add(new Option('Überspringen oder zuordnen',''));
    for (const key of names) select.add(new Option(INGREDIENTS[key][0]+' · '+INGREDIENTS[key][1],key));
    select.value=Object.hasOwn(INGREDIENTS,item.id)?item.id:'';
    function updateUnit() {
      caption.textContent='Gesamtmenge im Vorrat'+(select.value?' ('+INGREDIENTS[select.value][1]+')':'');
    }
    updateUnit();
    if (select.value && Number.isFinite(item.amount) && item.amount>=0.01 && item.amount<=10000) input.value=item.amount;
    select.onchange=()=>{input.value='';updateUnit();};
    review.append(row);
    return {select,input};
  });
  const status=document.createElement('p');
  status.setAttribute('role','status');
  review.append(status);
  remyButton(review,label,()=>{
    if (!review.reportValidity()) return;
    const stock=Object.create(null);
    const selected=new Set();
    for (const {select,input} of entries) {
      if (!select.value) continue;
      if (selected.has(select.value)) {
        status.textContent='Bitte fasse doppelte Zutaten in einer Zeile zusammen und überspringe die zweite Zeile.';return;
      }
      selected.add(select.value);
      if (input.value!=='') stock[select.value]=input.valueAsNumber;
    }
    if (!selected.size && !apply) {status.textContent='Wähle mindestens eine Zutat zum Übernehmen aus.';return;}
    if (apply) {apply(stock,[...selected].map(id=>INGREDIENTS[id][0]));return;}
    for (const id of selected) {
      if (Object.hasOwn(stock,id)) setInventoryAmount(id,stock[id]);
      else if (!state.pantry.includes(id)) state.pantry.push(id);
    }
    save();
    render();
    openPantry();
    toast('Vorräte übernommen.');
  });
  container.append(review);
}

function openPantryPhoto() {
  remyForm({
    title:'Kühlschrank per Foto erfassen', action:'Foto auswerten', back:openPantry,
    fields:'<label class="field">Kühlschrankfoto<input name="image" type="file" accept="image/*" capture="environment" required></label>',
    notice:'Das verkleinerte Foto und der Zutatenkatalog werden an Cloudflare und OpenAI gesendet. Prüfe die erkannten Zutaten. Ohne Mengenangabe wird die Zutat nur markiert.',
    async run(fields) {
      const image=await remyPhotoData(fields.image.files[0]);
      const {items}=await askRemy('pantry-photo',{image,catalog:remyCatalog()});
      return result=>reviewRemyStock(result,items,'Vorräte übernehmen');
    },
  });
}

function openRemyLeftovers() {
  const week=state.week;
  const today=new Date();
  remyForm({
    title:'Mit Vorräten planen', action:'Vorräte und Wunsch prüfen',
    fields:`<label class="field">Was ist da und was soll Remy einplanen?<textarea name="wish" maxlength="1200" rows="4" placeholder="200 g Rinderhack, 1 Zucchini, morgen etwas in 20 Minuten" required></textarea></label>
    <p class="muted">Woche ab ${week}. Remy plant ab heute oder dem gewünschten Starttag auf freie Tage dieser Woche.</p>`,
    notice:'Dein Text und der Zutatenkatalog werden an Cloudflare und OpenAI gesendet. Die Rezeptauswahl berücksichtigt deine Filter und deinen gespeicherten Vorrat.',
    async run(fields) {
      const {criteria,items,startOffset}=await askRemy('leftovers',{wish:fields.wish.value.trim(),catalog:remyCatalog()});
      return result=>{
        const preview=document.createElement('div');
        const start=new Date(today);
        if (Number.isInteger(startOffset) && startOffset>=0 && startOffset<7) start.setDate(start.getDate()+startOffset);
        const suggest=(stock,selected)=>{
          preview.replaceChildren();
          try {
            if (state.week!==week) throw new Error('Bitte öffne den Vorratsplaner für die ausgewählte Woche erneut.');
            const {plan}=assistantPlan({...criteria,preferIngredients:selected},{fromDate:iso(start),stock});
            for (const {id,day,people} of plan) {
              const title=state.ownRecipes[id]?.title ?? recipeById(id).title;
              remyNote(preview,`${dateForDay(day)} · ${title} · ${people} Portion(en)`);
            }
            const needs=shoppingTotalsForAssistant([...meals(),...plan]);
            const missing=needs.filter(({id,needed})=>needed>(stock[id]??inventoryAmount(id)));
            remyNote(preview,missing.length?'Für diese Woche noch einkaufen: '+missing.map(({id,needed})=>
              `${fmt(needed-(stock[id]??inventoryAmount(id)))} ${INGREDIENTS[id][1]} ${INGREDIENTS[id][0]}`).join(', '):'Alles für diese Woche ist im Vorrat.');
            remyButton(preview,'Plan und bestätigte Vorratsmengen übernehmen',()=>{
              if (state.week!==week || plan.some(item=>meals().some(meal=>meal.day===item.day))) {
                preview.textContent='Der Wochenplan hat sich geändert. Bitte erstelle einen neuen Vorschlag.';return;
              }
              for (const [id,amount] of Object.entries(stock)) setInventoryAmount(id,amount);
              for (const item of plan) addRecipe(item.id,item.people,item.day);
              $('#modal').close();
              setView('shop');
            });
          } catch(error) {remyNote(preview,error.message);}
        };
        if (items.length) {
          remyNote(result,'Prüfe die Zuordnung und die Gesamtmengen. Leere Mengen ändern deinen gespeicherten Vorrat nicht.');
          reviewRemyStock(result,items,'Plan und Einkaufsvorschau anzeigen',suggest);
          result.querySelector('form')?.addEventListener('input',()=>preview.replaceChildren());
        } else suggest({},[]);
        result.append(preview);
      };
    },
  });
}

function remyRecipeContext(recipe,people,step=null) {
  return {
    title:state.ownRecipes[recipe.id]?.title ?? recipe.title,
    minutes:recipe.time,
    people,
    ingredients:Object.entries(recipe.ingredients).map(([id,amount])=>({id,name:INGREDIENTS[id][0],unit:INGREDIENTS[id][1],amountPerPortion:amount})),
    steps:state.ownRecipes[recipe.id]?.steps ?? recipe.steps,
    currentStep:Number.isInteger(step) && step>=0 && step<recipe.steps.length ? step+1 : null,
  };
}

function openRecipeAdaptation(recipe,people,mode) {
  remyForm({
    title:'Rezept mit KI anpassen', action:'Anpassung vorschlagen', back:()=>detail(recipe.id,people,mode),
    fields:'<label class="field">Was soll Remy ändern?<textarea name="wish" maxlength="1200" rows="4" placeholder="Ich habe keinen Feta. Was kann ich stattdessen verwenden?" required></textarea></label>',
    notice:'Rezept, Wunsch und Zutatenkatalog werden an Cloudflare und OpenAI gesendet. Bei Unverträglichkeiten prüfe die Zutatenlisten und Hinweise auf der Verpackung.',
    async run(fields) {
      const {recipe:draft,note}=await askRemy('adapt',{wish:fields.wish.value.trim(),recipe:remyRecipeContext(recipe,people),catalog:remyCatalog()});
      const template={
        title:draft.title.slice(0,100),time:draft.time,steps:draft.steps.slice(0,30).map(step=>step.slice(0,500)),
        ingredients:draft.ingredients.slice(0,40).map(({id,amount,name})=>[Object.hasOwn(INGREDIENTS,id)?id:null,amount,name]),
      };
      return result=>{
        remyNote(result,note);
        remyNote(result,'Prüfe Mengen und Schritte im Entwurf. Du kannst die Variante als eigenes Rezept speichern und die Nährwerte neu schätzen.');
        remyButton(result,'Entwurf prüfen und bearbeiten',()=>editOwnRecipe(undefined,template));
      };
    },
  });
}

function openCookQuestion(recipe,people,step) {
  remyForm({
    title:'Remy beim Kochen fragen', action:'Frage stellen',
    fields:'<label class="field">Deine Frage<textarea name="wish" maxlength="1200" rows="4" placeholder="Kann ich diesen Schritt vorbereiten?" required></textarea></label>',
    notice:'Frage, Rezept und aktueller Kochschritt werden an Cloudflare und OpenAI gesendet.',
    async run(fields) {
      const {answer}=await askRemy('cook',{wish:fields.wish.value.trim(),recipe:remyRecipeContext(recipe,people,step)});
      return result=>remyNote(result,answer);
    },
  });
}

$('#remy-leftovers').onclick=openRemyLeftovers;
