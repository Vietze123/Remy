const foodId = food => `food:${Object.keys(food.ingredients)[0]}`;
const nutritionItem = id => recipeById(id) || foods.find(food => foodId(food) === id);
const maxPortions = 12;

function initRoutines() {
  state.favorites = Array.isArray(state.favorites) ? [...new Set(state.favorites.filter(id => recipeById(id)))] : [];
  state.inventory = Object.fromEntries(Object.entries(storedRecord(state.inventory))
    .filter(([id,amount]) => Object.hasOwn(INGREDIENTS,id) && Number.isFinite(amount) && amount > 0));
  state.pantry = [...new Set([...state.pantry,...Object.keys(state.inventory)])];
  state.eaten = storedRecord(state.eaten);
  state.manualTemplates = Array.isArray(state.manualTemplates) ? state.manualTemplates.filter(template =>
    template && typeof template.key === 'string' && safeMealKey.test(template.key) &&
    typeof template.title === 'string' && template.title.trim() && validManualNutrients(template.nutrients)) : [];
  $('#favorites-open').onclick = openFavorites;
  $('#timer-stop').onclick = stopCookTimer;
  $('#modal').addEventListener('close', () => { if (view === 'balance') renderDailyBalance(); });
  document.addEventListener('click',handleRoutineClick);
  if (Number.isFinite(state.timer?.endsAt)) startTimerUpdates();
}

function handleRoutineClick(event) {
  const button = event.target.closest('button');
  if (!button) return;
  const {favorite,eaten,logRemove,leftover,timerMinutes,stockOpen} = button.dataset;
  if (favorite) toggleFavorite(favorite,button);
  if (eaten) openEatenEntry(eaten,button.dataset.amount);
  if (logRemove) removeEatenEntry(logRemove);
  if (leftover) openLeftoverForm(leftover);
  if (timerMinutes) startCookTimer(Number(timerMinutes));
  if (stockOpen) openPantry();
}

function favoriteButton(id) {
  const saved = state.favorites.includes(id);
  return `<button class="cook-secondary" data-favorite="${id}" aria-pressed="${saved}">${saved ? 'Als Favorit gespeichert' : 'Als Favorit speichern'}</button>`;
}

function toggleFavorite(id,button) {
  if (!recipeById(id)) return;
  const saved = !state.favorites.includes(id);
  state.favorites = saved ? [...state.favorites,id] : state.favorites.filter(entry => entry !== id);
  save();
  button.textContent = saved ? 'Als Favorit gespeichert' : 'Als Favorit speichern';
  button.setAttribute('aria-pressed',String(saved));
}

function openFavorites() {
  const entries = state.favorites.map(recipeById);
  openModal(`<h2>Favoriten</h2>${entries.length ? entries.map(recipe => `<article class="planner-result fitness-result">
    ${recipePhotoImage(recipe,{width:200,className:"fitness-photo",decorative:true,lazy:true})}
    <div class="fitness-result-body"><strong>${recipe.title}</strong><p>${timeLabel(recipe)}</p>
    <button class="cook-secondary" data-planner-recipe="${recipe.id}" data-planner-back="favorites">Rezept ansehen</button></div></article>`).join('')
    : '<p>Speichere ein Rezept in seiner Detailansicht. Hier findest du deine Favoriten wieder.</p>'}`);
}

function eatenEntries(date = iso(new Date())) {
  const entries = state.eaten[date];
  return Array.isArray(entries) ? entries.filter(entry => entry &&
    typeof entry.key === 'string' && safeMealKey.test(entry.key) &&
    (entry.kind === 'manual' ? typeof entry.title === 'string' && validManualNutrients(entry.nutrients) :
    nutritionItem(entry.id) && Number.isFinite(entry.portions) && entry.portions > 0 && entry.portions <= maxPortions)) : [];
}

function validManualNutrients(values) {
  return Array.isArray(values) && values.length === NUTRIENTS.length &&
    values.some(value => value !== null) && values.every(value => value === null || (Number.isFinite(value) && value >= 0));
}

function manualEntryTitle(entry) {
  const characters = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
  return (entry.title.trim().slice(0,80) || 'Manueller Eintrag').replace(/[&<>"']/g,character => characters[character]);
}

function eatenTotals(date) {
  const total = NUTRIENTS.map(() => 0);
  for (const entry of eatenEntries(date)) {
    const manual = entry.kind === 'manual';
    const values = manual ? entry.nutrients : nutritionItem(entry.id).nutrients;
    values.forEach((value,i) => { total[i] += (value ?? 0) * (manual ? 1 : entry.portions); });
  }
  return total;
}

function remainingFromEaten(additional,tracked,hasTracked) {
  return additional.map((value,i) => {
    const goal = goalValue(i);
    return goal === null || (value === null && !hasTracked) ? null : Math.max(0,goal - tracked[i] - (value ?? 0));
  });
}

function eatenButton(id,portions=1) {
  return `<button class="cook-secondary" data-eaten="${id}" data-amount="${portions}">Gegessen</button>`;
}

function nextEntryKey() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function logEaten(id,portions,date=iso(new Date())) {
  if (!nutritionItem(id) || !Number.isFinite(portions) || portions <= 0 || portions > maxPortions || !validDate(date)) return false;
  state.eaten[date] = [...eatenEntries(date),{id,portions,key:nextEntryKey()}];
  save();
  return true;
}

function logManualEaten(title, nutrients, date = iso(new Date())) {
  if (typeof title !== 'string' || !validManualNutrients(nutrients) || !validDate(date)) return false;
  state.eaten[date] = [...eatenEntries(date),{kind:'manual',title:title.trim().slice(0,80),nutrients:[...nutrients],key:nextEntryKey()}];
  save();
  return true;
}

function showSavedDailyBalance() {
  plannerDetailBack = null;
  $('#modal').close();
  setView('balance');
  toast('Zur heutigen Tagesbilanz hinzugefügt.');
}

function openManualEatenEntry() {
  const templates = state.manualTemplates;
  openModal(`<h2>Essen eintragen</h2>
    <p class="muted">Gib die Werte für die Menge ein, die du tatsächlich gegessen oder getrunken hast. Unbekannte Felder kannst du leer lassen.</p>
    <form id="manual-eaten-form">
      ${templates.length ? `<label class="field">Vorlage oder neuer Eintrag<select id="manual-template" name="template">
        <option value="">Neu eingeben</option>${templates.map(template => `<option value="${template.key}">${manualEntryTitle(template)}</option>`).join('')}
      </select></label>` : ''}
      <label class="field">Name (optional)<input name="title" maxlength="80" placeholder="z. B. Proteinriegel"></label>
      <div class="planner-inputs">${NUTRIENTS.map(([label,unit],i) => `<label class="field">${label} (${unit})<input name="nutrient-${i}" type="number" min="0" step="any" inputmode="decimal"></label>`).join('')}</div>
      <label class="pref-choice"><input name="saveTemplate" type="checkbox"> <span id="manual-template-label">Als Vorlage speichern</span></label>
      <p id="manual-eaten-error" role="alert"></p>
      <button class="primary" type="submit">Für heute eintragen</button>
    </form>`);
  if (templates.length) $('#manual-template').onchange = event => {
    const fields = $('#manual-eaten-form').elements;
    const template = templates.find(entry => entry.key === event.target.value);
    fields.title.value = template?.title ?? '';
    NUTRIENTS.forEach((_,i) => { fields[`nutrient-${i}`].value = template?.nutrients[i] ?? ''; });
    fields.saveTemplate.checked = false;
    $('#manual-template-label').textContent = template ? 'Änderungen in der Vorlage speichern' : 'Als Vorlage speichern';
    $('#manual-eaten-error').textContent = '';
  };
  $('#manual-eaten-form').onsubmit = event => {
    event.preventDefault();
    const fields = event.currentTarget.elements;
    const nutrients = NUTRIENTS.map((_,i) => {
      const value = fields[`nutrient-${i}`].valueAsNumber;
      return Number.isNaN(value) ? null : value;
    });
    const title = fields.title.value.trim().slice(0,80);
    const wantsTemplate = fields.saveTemplate?.checked === true;
    if (wantsTemplate && !title) {
      $('#manual-eaten-error').textContent = 'Gib der Vorlage einen Namen, damit du sie wiederfindest.';
      fields.title.focus();
      return;
    }
    if (!logManualEaten(title,nutrients)) {
      $('#manual-eaten-error').textContent = 'Trage mindestens einen Nährwert ein.';
      return;
    }
    if (wantsTemplate) saveManualTemplate(title,nutrients,fields.template?.value);
    showSavedDailyBalance();
  };
}

function saveManualTemplate(title,nutrients,selectedKey) {
  const existing = state.manualTemplates.find(template => template.key === selectedKey) ||
    state.manualTemplates.find(template => template.title.toLocaleLowerCase('de') === title.toLocaleLowerCase('de') &&
      template.nutrients.every((value,i) => value === nutrients[i]));
  const template = {key:existing?.key ?? nextEntryKey(),title,nutrients:[...nutrients]};
  state.manualTemplates = existing ? state.manualTemplates.map(entry => entry.key === existing.key ? template : entry) :
    [...state.manualTemplates,template];
  save();
}

function openEatenEntry(id, suggested) {
  const item = nutritionItem(id);
  if (!item) return;
  const portions = Math.max(.25,Math.min(maxPortions,Number(suggested) || 1));
  openModal(`<h2>Gegessen eintragen</h2><p>${item.title}${item.portion ? ` · ${item.portion} pro Portion` : ''}</p>
    <form id="eaten-form"><label class="field">Wie viele Portionen hast du gegessen?<input name="portions" type="number" min="0.25" max="12" step="0.25" value="${portions}" required></label>
    <button class="primary" type="submit">Für heute eintragen</button></form>
    <div class="routine-actions"><button class="cook-secondary" id="eaten-manual">Essen eintragen</button></div>`);
  $('#eaten-manual').onclick = openManualEatenEntry;
  $('#eaten-form').onsubmit = event => {
    event.preventDefault();
    if (!logEaten(id,event.currentTarget.elements.portions.valueAsNumber)) return;
    showSavedDailyBalance();
  };
}

function removeEatenEntry(key) {
  const date = iso(new Date());
  state.eaten[date] = eatenEntries(date).filter(entry => entry.key !== key);
  save();
  if (view === 'balance' && !$('#modal').open) renderDailyBalance();
  else openFitness('consumed');
}

function dailyManualIntake(date) {
  const entry = state.dailyNutrition;
  const values = storedRecord(state.consumedNutritionHistory)[date] ??
    (entry?.date === date && entry.mode === 'consumed' ? entry.values : null);
  if (!Array.isArray(values)) return null;
  return NUTRIENTS.map((_,i) => Number.isFinite(values[i]) && values[i] >= 0 ? values[i] : null);
}

let balanceHistoryWeek;

function balanceHistoryMarkup(today) {
  const currentWeek = weekOfDate(today).week;
  const savedDates = [...Object.keys(state.eaten), ...Object.keys(storedRecord(state.consumedNutritionHistory)), state.dailyNutrition?.date]
    .filter(date => validDate(date) && date <= today && (eatenEntries(date).length || dailyManualIntake(date)?.some(value => value > 0)));
  const earliestWeek = weekOfDate([today,...savedDates].sort()[0]).week;
  const week = balanceHistoryWeek >= earliestWeek && balanceHistoryWeek <= currentWeek ? balanceHistoryWeek : currentWeek;
  const label = (date,options) => new Date(date+'T12:00:00').toLocaleDateString('de-DE',options);
  const rangeOptions = {day:'numeric',month:'numeric',year:'numeric'};
  const dailyRows = Array.from({length:7},(_,day) => {
    const date = dateInWeek(week,day);
    const entries = eatenEntries(date);
    const manual = dailyManualIntake(date);
    const weekday = label(date,{weekday:'long',day:'numeric',month:'numeric'});
    const hasManual = manual?.some(value => value > 0);
    if (date > today || (!entries.length && !hasManual)) {
      return `<li class="planner-result"><strong>${weekday}</strong><p class="muted">${date > today ? 'Bevorstehend' : 'Keine Einträge'}</p></li>`;
    }
    const totals = eatenTotals(date);
    const values = NUTRIENTS.map(([name,unit],i) => {
      const hasValue = entries.some(entry => (entry.kind === 'manual' ? entry.nutrients : nutritionItem(entry.id).nutrients)[i] != null)
        || manual?.[i] > 0;
      return [name,hasValue ? fmt(totals[i]+(manual?.[i] ?? 0))+' '+unit : '—'];
    });
    return `<li class="planner-result"><details ${date === today ? 'open' : ''}>
      <summary><strong>${weekday}</strong> · ${values.slice(0,4).map(([name,value])=>name+' '+value).join(' · ')}</summary>
      <ul class="balance-nutrients">${values.map(([name,value])=>`<li class="balance-nutrient"><span>${name}</span><strong>${value}</strong></li>`).join('')}</ul>
      <ul>${entries.map(entry=>`<li>${entry.kind === 'manual' ? manualEntryTitle(entry) :
        nutritionItem(entry.id).title+' · '+fmt(entry.portions)+' Port.'}</li>`).join('')}
        ${hasManual ? '<li>Zusätzliche manuelle Tageswerte</li>' : ''}</ul>
    </details></li>`;
  });
  return `<section class="balance-panel" aria-labelledby="balance-history-title">
    <h2 id="balance-history-title" tabindex="-1">Wochenhistorie</h2>
    <p class="muted">${label(week,rangeOptions)} bis ${label(dateInWeek(week,6),rangeOptions)}</p>
    <div class="planner-actions">
      <button type="button" class="cook-secondary" id="balance-prev-week" data-week="${dateInWeek(week,-7)}" ${week === earliestWeek ? 'disabled' : ''}>Vorherige Woche</button>
      <button type="button" class="cook-secondary" id="balance-next-week" data-week="${dateInWeek(week,7)}" ${week === currentWeek ? 'disabled' : ''}>Nächste Woche</button>
    </div>
    <ul class="balance-log">${dailyRows.join('')}</ul>
  </section>`;
}

let balanceView = 'today';

function renderDailyBalance() {
  const now = new Date();
  const date = iso(now);
  const entries = eatenEntries(date);
  const manual = dailyManualIntake(date);
  const hasManual = manual?.some(value => value > 0);
  const totals = eatenTotals(date).map((value,i) => value + (manual?.[i] ?? 0));
  const nutrition = NUTRIENTS.map(([label,unit],i) => {
    const percent = nutrientPercent(i,totals[i]);
    const goal = goalValue(i);
    const overLimit = upperLimits.has(i) && goal !== null && totals[i] > goal;
    return `<li class="balance-nutrient${overLimit ? ' balance-over' : ''}">
      <span>${label}</span><strong>${fmt(totals[i])} ${unit}</strong>
      ${goal === null ? '<small>Kein Tageswert hinterlegt</small>' : `<small>${percent} % · ${upperLimits.has(i) ? 'max. ' : 'Tageswert '}${fmt(goal)} ${unit}${overLimit ? ' · überschritten' : ''}</small>
      <div class="bar" aria-hidden="true"><span style="width:${Math.min(100,percent)}%"></span></div>`}
    </li>`;
  });
  $('#balance-content').innerHTML = `
    <div class="balance-switch" role="group" aria-label="Tagesbilanz oder Verlauf">
      <button type="button" class="cook-secondary" id="balance-today" aria-pressed="${balanceView === 'today'}">Heute</button>
      <button type="button" class="cook-secondary" id="balance-history" aria-pressed="${balanceView === 'history'}">Verlauf</button>
    </div>
    <div ${balanceView === 'today' ? '' : 'hidden'}>
    <p class="muted">${now.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p>
    <section class="balance-panel" aria-labelledby="balance-log-title"><h2 id="balance-log-title">Heute gegessen</h2>
      <div class="routine-actions"><button class="primary" id="balance-manual">Essen eintragen</button></div>
      ${entries.length ? `<ul class="balance-log">${entries.map(entry => {
        if (entry.kind === 'manual') {
          const title = manualEntryTitle(entry);
          const values = entry.nutrients.flatMap((value,i) => value === null ? [] : [`${NUTRIENTS[i][0]} ${fmt(value)} ${NUTRIENTS[i][1]}`]);
          return `<li class="planner-result"><strong>${title}</strong><p>Manuell · ${values.join(' · ')}</p>
            <button class="cook-secondary" data-log-remove="${entry.key}" aria-label="Eintrag für ${title} entfernen">Entfernen</button></li>`;
        }
        const item = nutritionItem(entry.id);
        const portions = entry.portions === 1 ? 'Portion' : 'Portionen';
        return `<li class="planner-result fitness-result">${recipePhotoImage(item,{width:200,className:"fitness-photo",decorative:true,lazy:true})}
          <div class="fitness-result-body"><strong>${item.title}</strong><p>${fmt(entry.portions)} ${portions} · ${fmt(item.nutrients[0]*entry.portions)} kcal</p>
          <button class="cook-secondary" data-log-remove="${entry.key}" aria-label="Eintrag für ${item.title} entfernen">Entfernen</button></div></li>`;
      }).join('')}</ul>` : '<p>Heute ist noch kein Gericht oder Lebensmittel eingetragen. Tippe in einem Rezept, im Kochmodus oder bei einem Fitness-Vorschlag auf „Gegessen“.</p>'}
      ${hasManual ? `<p class="muted">Zusätzlich manuell erfasst: ${manual.flatMap((value,i) => value > 0 ? [`${NUTRIENTS[i][0]} ${fmt(value)} ${NUTRIENTS[i][1]}`] : []).join(' · ')}</p>` : ''}
      <div class="planner-actions"><button class="primary" data-view="discover">Rezepte entdecken</button><button class="cook-secondary" id="balance-fitness">Tagesziele &amp; Fitness</button></div>
    </section>
        <section class="balance-panel" aria-labelledby="balance-totals-title"><h2 id="balance-totals-title">Nährwerte heute</h2>
      <p class="muted">${goalLabel()}. Die Werte sind Schätzungen.</p><ul class="balance-nutrients">${nutrition.join('')}</ul>
    </section>

    </div><div ${balanceView === 'history' ? '' : 'hidden'}>${balanceHistoryMarkup(date)}</div>`;
  for (const [id,selection] of [['#balance-today','today'],['#balance-history','history']]) {
    $(id).onclick = () => {
      balanceView = selection;
      renderDailyBalance();
      $(id).focus();
    };
  }
  for (const id of ['#balance-prev-week','#balance-next-week']) {
    $(id).onclick = event => {
      balanceHistoryWeek = event.currentTarget.dataset.week;
      renderDailyBalance();
      ($(id).disabled ? $('#balance-history-title') : $(id)).focus();
    };
  }
  $('#balance-fitness').onclick = () => openFitness('consumed');
  $('#balance-manual').onclick = openManualEatenEntry;
}

function eatenSummary() {
  const entries = eatenEntries();
  if (!entries.length) return '';
  const total = eatenTotals();
  return `<details class="routine-ledger"><summary>Heute gegessen: ${entries.length} ${entries.length === 1 ? 'Eintrag' : 'Einträge'} · ${fmt(total[0])} kcal · ${fmt(total[1])} g Eiweiß</summary>
    ${entries.map(entry => `<div class="routine-ledger-entry"><span>${entry.kind === 'manual' ? `${manualEntryTitle(entry)} · Manuell` : `${nutritionItem(entry.id).title} · ${fmt(entry.portions)} Port.`}</span>
      <button class="cook-secondary" data-log-remove="${entry.key}">Entfernen</button></div>`).join('')}</details>`;
}

function inventoryAmount(id) {
  return state.inventory?.[id] || 0;
}

function setInventoryAmount(id, amount) {
  if (!Object.hasOwn(INGREDIENTS,id) || !Number.isFinite(amount) || amount < 0) return;
  const previous = inventoryAmount(id);
  if (amount > 0) {
    state.inventory[id] = amount;
    if (!state.pantry.includes(id)) state.pantry.push(id);
  } else delete state.inventory[id];
  if (previous > amount) {
    for (const key of Object.keys(state.checked)) if (key.endsWith(`|${id}`)) delete state.checked[key];
  }
  save();
}

function dateInWeek(week,day) {
  const date = new Date(week+'T12:00:00');
  date.setDate(date.getDate()+day);
  return iso(date);
}

function weekOfDate(value) {
  if (!validDate(value)) return null;
  const date = new Date(value+'T12:00:00');
  const day = (date.getDay()+6)%7;
  date.setDate(date.getDate()-day);
  return {week:iso(date),day};
}

function isLeftover(meal) {
  return Boolean(meal.source && validDate(meal.source.week) && typeof meal.source.key === 'string' && safeMealKey.test(meal.source.key));
}

function reservedLeftovers(week,key,exceptKey) {
  let portions = 0;
  for (const date of Object.keys(state.plans)) {
    for (const meal of meals(date)) {
      if (meal.key !== exceptKey && isLeftover(meal) && meal.source.week === week && meal.source.key === key) portions += meal.people;
    }
  }
  return portions;
}

function leftoverRoom(meal, week=state.week, exceptKey) {
  if (isLeftover(meal)) {
    const source = meals(meal.source.week).find(entry => entry.key === meal.source.key && !isLeftover(entry));
    return source ? Math.max(0,source.people - 1 - reservedLeftovers(meal.source.week,source.key,exceptKey)) : 0;
  }
  return Math.max(0,meal.people - 1 - reservedLeftovers(week,meal.key,exceptKey));
}

function planLeftovers(sourceWeek,sourceKey,portions,date) {
  const source = meals(sourceWeek).find(meal => meal.key === sourceKey && !isLeftover(meal));
  const target = weekOfDate(date);
  if (!source || !target || date <= dateInWeek(sourceWeek,source.day) ||
      !Number.isInteger(portions) || portions < 1 || portions > leftoverRoom(source,sourceWeek)) return false;
  const entry = {id:source.id,people:portions,day:target.day,key:nextEntryKey(),source:{week:sourceWeek,key:sourceKey}};
  state.plans[target.week] = [...meals(target.week),entry];
  save();
  return entry;
}

function openLeftoverForm(key) {
  const week = state.week;
  const meal = meals().find(entry => entry.key === key && !isLeftover(entry));
  if (!meal) return;
  const room = leftoverRoom(meal,week);
  if (!room) { toast('Erhöhe zuerst die Kochportionen im Wochenplan.'); return; }
  const nextDay = dateInWeek(week,meal.day+1);
  openModal(`<h2>Reste einplanen</h2><p>${recipeById(meal.id).title}</p>
    <p class="muted">Du hast ${meal.people} Kochportionen geplant. Bis zu ${room} kannst du für später einplanen. Die Einkaufsliste zählt die Zutaten einmal.</p>
    <form id="leftover-form"><label class="field">Tag<input name="day" type="date" min="${nextDay}" value="${nextDay}" required></label>
    <label class="field">Portionen<input name="portions" type="number" min="1" max="${room}" value="${Math.min(2,room)}" required></label>
    <button class="primary" type="submit">Reste einplanen</button></form>`);
  $('#leftover-form').onsubmit = event => {
    event.preventDefault();
    const fields = event.currentTarget.elements;
    if (!planLeftovers(week,key,fields.portions.valueAsNumber,fields.day.value)) {
      toast('Wähle einen späteren Tag und eine verfügbare Portionszahl.'); return;
    }
    $('#modal').close(); render(); toast('Reste eingeplant.');
  };
}

function allowedPortions(meal,next) {
  if (isLeftover(meal)) return next <= leftoverRoom(meal,state.week,meal.key);
  return next > reservedLeftovers(state.week,meal.key);
}

function allowedMealDay(meal,day) {
  const newDate = dateInWeek(state.week,day);
  if (isLeftover(meal)) {
    const parent = meals(meal.source.week).find(entry => entry.key === meal.source.key);
    return Boolean(parent && newDate > dateInWeek(meal.source.week,parent.day));
  }
  return Object.keys(state.plans).every(week => meals(week).every(entry =>
    !isLeftover(entry) || entry.source.week !== state.week || entry.source.key !== meal.key || newDate < dateInWeek(week,entry.day)));
}

function canRemoveMeal(week,key) {
  if (!reservedLeftovers(week,key)) return true;
  toast('Entferne zuerst die dazu eingeplanten Reste.');
  return false;
}

let timerInterval;
let timerAudio;

function recipeStepMinutes(text) {
  const times = [...text.matchAll(/\b(\d+)\s*(?:[–—-]\s*(\d+))?\s*Minuten\b/gi)];
  return [...new Set(times.map(match => Number(match[2] || match[1])))].filter(n => n > 0 && n <= 180);
}

function timerControls(text) {
  const times = recipeStepMinutes(text);
  return `<div class="cook-timer-actions">${times.map(minutes => `<button class="cook-secondary" data-timer-minutes="${minutes}">${minutes} Min. Timer</button>`).join('')}
    <form id="cook-timer-custom"><label>Timer in Minuten <input name="minutes" type="number" min="1" max="180" value="${times[0] || 5}" required></label>
    <button class="cook-secondary" type="submit">Starten</button></form></div>`;
}

function startCookTimer(minutes) {
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) return;
  if (state.timer?.endsAt > Date.now()) { toast('Stoppe erst den laufenden Timer.'); return; }
  try {
    const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (Audio) { timerAudio ||= new Audio(); timerAudio.resume().catch(() => {}); }
  } catch {}
  state.timer = {endsAt:Date.now()+minutes*60000};
  save(); startTimerUpdates();
}

function stopCookTimer() {
  state.timer = null;
  clearInterval(timerInterval); timerInterval = undefined;
  $('#cook-timer-status').hidden = true;
  save();
}

function startTimerUpdates() {
  clearInterval(timerInterval);
  timerInterval = setInterval(updateCookTimer,250);
  updateCookTimer();
}

function updateCookTimer() {
  const status = $('#cook-timer-status');
  status.hidden = false;
  const seconds = Math.max(0,Math.ceil((state.timer.endsAt-Date.now())/1000));
  const label = $('#timer-remaining');
  label.textContent = seconds ? `Timer ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}` : 'Koch-Timer abgelaufen';
  $('#timer-stop').textContent = seconds ? 'Stoppen' : 'Schließen';
  if (seconds) return;
  clearInterval(timerInterval); timerInterval = undefined;
  if (state.timer.notified) return;
  state.timer.notified = true;
  save();
  toast('Dein Koch-Timer ist abgelaufen.');
  if (timerAudio?.state === 'running') {
    const tone = timerAudio.createOscillator();
    const gain = timerAudio.createGain();
    gain.gain.value = .08;
    tone.frequency.value = 740;
    tone.connect(gain).connect(timerAudio.destination);
    tone.start(); tone.stop(timerAudio.currentTime+.35);
  }
}
