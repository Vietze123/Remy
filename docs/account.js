const remyAccount = (() => {
  const key='remy-account-session';
  const guestKey='tellerliebe-v1';
  const url='https://remy-assistent.nicolas-vietze.workers.dev/api/account/';
  const syncedKeys=['people','plans','checked','filter','vegan','maxTime','timeFilterVersion','recipeKind','glutenFree','lactoseFree',
    'advancedRecipeFilters','goals','pantry','includeBasics','inventory','favorites','eaten','manualTemplates','dailyNutrition',
    'consumedNutritionHistory','ownRecipes','hiddenRecipes','cooking','week'];
  const snapshot = source => Object.fromEntries(syncedKeys.filter(name=>Object.hasOwn(source??{},name)).map(name=>[name,source[name]]));
  function read(storage,name) {
    try {return JSON.parse(storage.getItem(name));} catch {return null;}
  }
  let session=read(sessionStorage,key);
  let timer, writing=false, blocked=false;
  function persist() {sessionStorage.setItem(key,JSON.stringify(session));}
  async function call(action,body,token=session?.token) {
    const response=await fetch(url+action,{
      method:body===undefined?'GET':'POST',signal:AbortSignal.timeout(15000),
      headers:{...(body===undefined?{}:{'Content-Type':'application/json'}),...(token?{Authorization:'Bearer '+token}:{})},
      body:body===undefined?undefined:JSON.stringify(body),
    });
    const data=await response.json().catch(()=>({}));
    if(!response.ok) throw Object.assign(new Error(data.error||'Der Kontodienst ist gerade nicht erreichbar.'),{status:response.status});
    return data;
  }
  function report(message) {
    const status=document.querySelector('#account-status');
    if(status) status.textContent=message;
    const button=document.querySelector('#account-open');
    if(button) button.dataset.pending=String(!!session?.dirty);
  }
  function write(state) {
    if(!session) {localStorage.setItem(guestKey,JSON.stringify(state));return;}
    const data=snapshot(state);
    if(JSON.stringify(data)===JSON.stringify(session.snapshot)) return;
    session.snapshot=JSON.parse(JSON.stringify(data));
    session.dirty=true;
    persist();
    if(!blocked) {clearTimeout(timer);timer=setTimeout(flush,450);}
  }
  async function flush() {
    if(!session?.dirty || writing || blocked) return !session?.dirty;
    writing=true;
    const current=session.snapshot;
    try {
      const {revision}=await call('save',{snapshot:current,revision:session.revision});
      session.revision=revision;
      session.dirty=session.snapshot!==current;
      persist();
      report(session.dirty?'Weitere Änderungen werden gespeichert …':'Deine Änderungen sind synchronisiert.');
      if(session.dirty) timer=setTimeout(flush,0);
      return !session.dirty;
    } catch(error) {
      blocked=[401,409].includes(error.status);
      report(error.message+' Änderungen bleiben in diesem Tab vorgemerkt.');
      return false;
    } finally {writing=false;}
  }
  function useServer({snapshot:data,revision}) {
    session.snapshot=snapshot(data);
    session.revision=revision;
    session.dirty=false;
    persist();
    location.reload();
  }
  function startAuth(mode='login') {
    const labels={login:'Anmelden',register:'Konto erstellen',reset:'Passwort zurücksetzen'};
    openModal(`<h2>${labels[mode]}</h2><form id="account-form">
      <label class="field">Nutzername<input name="username" autocomplete="username" minlength="3" maxlength="30" required></label>
      ${mode==='reset'?'<label class="field">Wiederherstellungscode<input name="code" spellcheck="false" maxlength="64" required></label>':''}
      <label class="field">${mode==='login'?'Passwort':'Neues Passwort (mindestens 12 Zeichen)'}<input name="password" type="password" autocomplete="${mode==='login'?'current-password':'new-password'}" minlength="12" maxlength="128" required></label>
      <p id="account-status" role="status"></p><button class="primary" type="submit">${labels[mode]}</button>
      </form><div class="planner-actions"><button type="button" class="cook-secondary" id="account-switch">${mode==='login'?'Konto erstellen':'Zur Anmeldung'}</button>
      ${mode==='login'?'<button type="button" class="cook-secondary" id="account-reset">Passwort vergessen</button>':''}</div>`);
    $('#account-switch').onclick=()=>startAuth(mode==='login'?'register':'login');
    if(mode==='login') $('#account-reset').onclick=()=>startAuth('reset');
    const form=$('#account-form');
    form.onsubmit=async event=>{
      event.preventDefault();
      const button=form.querySelector('button');
      button.disabled=true;
      try {
        const payload={username:form.elements.username.value,password:form.elements.password.value,
          ...(mode==='reset'?{recoveryCode:form.elements.code.value.trim().toLowerCase()}:{})};
        const credentials=await call(mode,payload,null);
        const remote=await call('data',undefined,credentials.token);
        if(!form.isConnected || !$('#modal').open) return;
        const guest=read(localStorage,guestKey);
        const enter=async importGuest=>{
          session={username:credentials.username,token:credentials.token,revision:remote.revision,
            snapshot:importGuest?snapshot(guest):snapshot(remote.snapshot),dirty:importGuest};
          persist();
          if(importGuest) await flush();
          location.reload();
        };
        openModal(`<h2>Konto öffnen</h2>${credentials.recoveryCode?'<p>Speichere diesen einmaligen Wiederherstellungscode. Damit kannst du dein Passwort zurücksetzen.</p><p><code id="account-code" style="overflow-wrap:anywhere"></code></p>':''}
          ${remote.snapshot===null && guest?'<p>Möchtest du die Gastdaten aus diesem Browser ins Konto übernehmen?</p><button type="button" class="primary" id="account-import">Gastdaten übernehmen</button>':''}
          <button type="button" class="cook-secondary" id="account-enter">${remote.snapshot===null && guest?'Ohne Gastdaten starten':'Zum Konto'}</button>`);
        if(credentials.recoveryCode) $('#account-code').textContent=credentials.recoveryCode;
        $('#account-enter').onclick=()=>enter(false);
        if($('#account-import')) $('#account-import').onclick=()=>enter(true);
      } catch(error) {
        if(form.isConnected) report(error.message);
      } finally {button.disabled=false;}
    };
  }
  function open() {
    if(!session) {startAuth();return;}
    openModal(`<h2>Mein Konto</h2><p id="account-name"></p><p id="account-status" role="status"></p>
      <div class="planner-actions">
      <button type="button" class="primary" id="account-sync">Synchronisieren</button>
      <button type="button" class="cook-secondary" id="account-download">Daten als Sicherung herunterladen</button>
      <button type="button" class="cook-secondary" id="account-reload">Kontostand vom Server laden</button>
      <button type="button" class="cook-secondary" id="account-out">Abmelden</button></div>`);
    $('#account-name').textContent=session.username;
    report(session.dirty?'Änderungen warten auf die Synchronisierung.':'Kontodaten werden geräteübergreifend gespeichert.');
    $('#account-download').onclick=()=>{
      const url=URL.createObjectURL(new Blob([JSON.stringify(session.snapshot,null,2)],{type:'application/json'}));
      const link=document.createElement('a');link.href=url;link.download='remy-kontodaten.json';link.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
    };
    $('#account-sync').onclick=async()=>{
      if (writing) return;
      if (session.dirty && !(await flush())) {if(blocked) report('Änderungen konnten nicht gespeichert werden. Sichere sie als Datei und lade dann den Kontostand vom Server.');return;}
      try {
        const remote=await call('data');
        if(session.dirty || writing) return;
        if(remote.revision!==session.revision) useServer(remote);
        else report('Dein Konto ist auf dem neuesten Stand.');
      } catch(error) {report(error.message);}
    };
    $('#account-reload').onclick=async()=>{
      if(writing || (session.dirty && !confirm('Ungesicherte Änderungen in diesem Tab verwerfen und den Kontostand vom Server laden?'))) return;
      const initial=session.snapshot;
      try {
        const remote=await call('data');
        if(initial===session.snapshot && !writing) useServer(remote);
      } catch(error) {report(error.message);}
    };
    $('#account-out').onclick=async()=>{
      if(writing) return;
      if(session.dirty && !(await flush()) && !confirm('Nicht synchronisierte Änderungen verwerfen? Du kannst sie vorher als Datei sichern.')) return;
      try {await call('logout',{});} catch(error) {if(error.status!==401){report(error.message);return;}}
      sessionStorage.removeItem(key);
      location.reload();
    };
  }
  async function init() {
    const button=document.querySelector('#account-open');
    try {
      if(!session) await call('status',undefined,null);
      button.hidden=false;
      button.textContent=session?'Mein Konto':'Anmelden';
      const note=document.querySelector('.local-note');
      if(session && note) note.textContent='Im Remy-Konto gespeichert';
      button.onclick=open;
      if(session?.dirty) await flush();
      else if(session) {
        const remote=await call('data');
        if(!session.dirty && !writing && remote.revision!==session.revision) useServer(remote);
      }
    } catch(error) {report(error.message);}
  }
  window.addEventListener('beforeunload',event=>{
    if(session?.dirty) {event.preventDefault();event.returnValue='';}
  });
  return {read:()=>session ? snapshot(session.snapshot) : read(localStorage,guestKey),write,init,aiToken:()=>session?.token,aiQuota:()=>call('ai-quota')};
})();
