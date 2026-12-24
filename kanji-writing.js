"use strict";

const kanjiWriting = (() => {
 const api = "https://api.wanikani.com/v2/";
 const subjects = new Map();
 const levelCache = new Map();
 const lastLevel = 27;
 const writingProgressKey = "kotoba-wanikani-writing-v1";
 let account;

 function markup(lesson){
  const words = lesson ? lesson.words.split("\n") : [];
  return `<section class="panel writing-studio" id="writing-studio">
   <h2>${lesson ? "Kanji handwriting" : "WaniKani handwriting"}</h2>
   ${lesson ? "" : `<p class="sub">Practice kanji from WaniKani levels 1–${lastLevel}. <a class="textlink" href="https://www.wkstats.com/charts/jlpt" target="_blank" rel="noopener">JLPT kanji coverage estimate ↗</a></p>
    <div class="writing-options">
     <label for="writing-level">WaniKani level</label>
     <select id="writing-level" class="picker" disabled>${Array.from({length:lastLevel}, (_,i) => `<option value="${i+1}">Level ${i+1}</option>`).join("")}</select>
     <button type="button" class="btn ghost" data-load-level disabled>Load level</button>
    </div>
    <p class="sub" role="status" data-level-status>Connect WaniKani below to choose a level. Free accounts can access levels 1–3.</p>
    <p class="sub" role="status" data-level-progress></p>`}
   <div class="writing-options">
    <label for="writing-character">Kanji</label>
    <select id="writing-character" class="picker" ${lesson ? "" : "disabled"}>${words.map(row => {
     const [kanji, , kana, cue] = row.split("|");
     const prompt = escapeHtml(kana + " · " + cue);
     return `<option value="${escapeHtml(kanji)}" data-prompt="${prompt}">${escapeHtml(kanji)} · ${prompt}</option>`;
    }).join("")}</select>
    <label for="writing-mode">Mode</label>
    <select id="writing-mode" class="picker"><option value="trace">Trace</option><option value="recall">From memory</option></select>
   </div>
   <p class="sub" data-writing-help></p>
   <div class="writing-workspace">
    <div>
     ${kanjiStrokes.markup()}
     <p class="sub" role="status" data-writing-status></p>
     <div class="actions"><button type="button" class="btn ghost" data-reset-strokes>Start over</button>
      <button type="button" class="btn" data-next-kanji>Next kanji</button></div>
     <a class="sub textlink" href="https://kanjivg.tagaini.net/" target="_blank" rel="noopener">Stroke data by KanjiVG (CC BY-SA 3.0)</a>
    </div>
    <section class="writing-mnemonics">
     <h3>WaniKani mnemonics</h3>
     <form data-wanikani-form>
      <p class="sub">Use a read-only <a class="textlink" href="https://www.wanikani.com/settings/personal_access_tokens" target="_blank" rel="noopener">WaniKani API token</a>. It stays in this open page.</p>
      <label for="writing-token">Personal API token</label>
      <input id="writing-token" class="field" type="password" autocomplete="off" required>
      <button type="submit" class="btn ghost">Connect WaniKani</button>
     </form>
     <div class="actions" data-wanikani-actions hidden>
      <button type="button" class="btn ghost" data-load-mnemonics>Show mnemonics</button>
      <button type="button" class="btn ghost" data-disconnect>Disconnect</button>
     </div>
     <p class="sub" role="status" data-wanikani-status></p>
     <div class="writing-stories" data-wanikani-stories hidden>
      <h4>Meaning mnemonic</h4><p data-meaning-mnemonic></p>
      <h4>Reading mnemonic</h4><p data-reading-mnemonic></p>
      <a class="textlink" data-wanikani-link target="_blank" rel="noopener">Open in WaniKani ↗</a>
     </div>
    </section>
   </div>
  </section>`;
 }

 async function wanikani(path, token, signal){
  const response = await fetch(api + path, {
   headers: {Authorization: "Bearer " + token, "Wanikani-Revision": "20170710"},
   redirect: "error",
   cache: "no-store",
   signal
  });
  if(response.status === 401 || response.status === 403)throw new Error("WaniKani rejected the token. Check it in WaniKani settings.");
  if(response.status === 429)throw new Error("WaniKani is receiving too many requests. Try again shortly.");
  if(!response.ok)throw new Error("WaniKani is unavailable. Try again.");
  return (await response.json()).data;
 }

 function mountMnemonics(panel, character, onAccountChange){
  const form = panel.querySelector("[data-wanikani-form]");
  const tokenField = form.querySelector("input");
  const connect = form.querySelector("button");
  const actions = panel.querySelector("[data-wanikani-actions]");
  const load = actions.querySelector("[data-load-mnemonics]");
  const status = panel.querySelector("[data-wanikani-status]");
  const stories = panel.querySelector("[data-wanikani-stories]");
  const link = stories.querySelector("[data-wanikani-link]");
  const meaning = stories.querySelector("[data-meaning-mnemonic]");
  const reading = stories.querySelector("[data-reading-mnemonic]");
  const asText = text => typeof text === "string" ? text.replace(/<[^>]*>/g, "") : "";
  let request;

  function clear(){
   request?.abort();
   request = undefined;
   connect.disabled = load.disabled = false;
   status.textContent = "";
   meaning.textContent = reading.textContent = "";
   stories.hidden = true;
   form.hidden = Boolean(account);
   actions.hidden = !account;
  }

  function report(error){
   status.textContent = error instanceof TypeError ? "Couldn’t reach WaniKani. Check your connection and try again." : error.message;
  }

  form.onsubmit = async event => {
   event.preventDefault();
   const token = tokenField.value.trim();
   if(!token || request)return;
   tokenField.value = "";
   const controller = request = new AbortController();
   connect.disabled = true;
   status.textContent = "Connecting to WaniKani…";
   try{
    const user = await wanikani("user", token, controller.signal);
    if(controller.signal.aborted)return;
    const cap = user?.subscription?.max_level_granted;
    if(!Number.isInteger(cap) || cap < 1)throw new Error("Couldn’t verify your WaniKani access level.");
    subjects.clear();
    levelCache.clear();
    account = {token, cap};
    clear();
    if(onAccountChange)onAccountChange();
    else{
     load.focus();
     load.click();
    }
   }catch(error){
    if(!controller.signal.aborted)report(error);
   }finally{
    if(request === controller){
     request = undefined;
     connect.disabled = false;
    }
   }
  };

  load.onclick = async () => {
   if(!account || request || !character.value)return;
   const kanji = character.value;
   const controller = request = new AbortController();
   load.disabled = true;
   status.textContent = "Loading mnemonics…";
   stories.hidden = true;
   try{
    if(!subjects.has(kanji)){
     const query = new URLSearchParams({types:"kanji", slugs:kanji, hidden:"false"});
     const results = await wanikani("subjects?" + query, account.token, controller.signal);
     if(controller.signal.aborted)return;
     const subject = results.find(item => item.data.characters === kanji)?.data;
     if(subject && (!Number.isInteger(subject.level) || subject.level > account.cap)){
      status.textContent = "This mnemonic is outside your current WaniKani access level.";
      return;
     }
     subjects.set(kanji, subject);
    }
    const subject = subjects.get(kanji);
    if(!subject){
     status.textContent = "WaniKani has no mnemonic for this kanji.";
     return;
    }
    meaning.textContent = asText(subject.meaning_mnemonic) || "No meaning mnemonic available.";
    reading.textContent = asText(subject.reading_mnemonic) || "No reading mnemonic available.";
    link.href = "https://www.wanikani.com/kanji/" + encodeURIComponent(kanji);
    status.textContent = "";
    stories.hidden = false;
   }catch(error){
    if(!controller.signal.aborted)report(error);
   }finally{
    if(request === controller){
     request = undefined;
     load.disabled = false;
    }
   }
  };

  actions.querySelector("[data-disconnect]").onclick = () => {
   account = undefined;
   subjects.clear();
   levelCache.clear();
   clear();
   onAccountChange?.();
   tokenField.focus();
  };
  clear();
  return clear;
 }

 function mount(panel){
  const character = panel.querySelector("#writing-character");
  const mode = panel.querySelector("#writing-mode");
  const reset = panel.querySelector("[data-reset-strokes]");
  const next = panel.querySelector("[data-next-kanji]");
  const level = panel.querySelector("#writing-level");
  const levelButton = panel.querySelector("[data-load-level]");
  const levelStatus = panel.querySelector("[data-level-status]");
  const levelProgress = panel.querySelector("[data-level-progress]");
  const clearMnemonics = mountMnemonics(panel, character, level ? refreshAccount : undefined);
  let levelRequest;
  let mastered = new Set();
  if(level){
   try{mastered = new Set(JSON.parse(localStorage.getItem(writingProgressKey)) || [])}catch{}
  }
  let loadId = 0;
  const grid = kanjiStrokes.mount(panel, () => {
   if(level && mode.value === "recall"){
    mastered.add(character.value);
    try{
     const previous = JSON.parse(localStorage.getItem(writingProgressKey)) || [];
     localStorage.setItem(writingProgressKey, JSON.stringify([...new Set([...previous, ...mastered])]));
    }catch{}
    updateLevelProgress();
   }
  });

  function updateCharacterLabels(){
   for(const option of character.options){
    const prompt = option.dataset.prompt;
    option.textContent = mode.value === "trace" ? [option.value, prompt].filter(Boolean).join(" · ") : prompt;
   }
  }

  function updateLevelProgress(){
   if(!level || !character.options.length)return;
   const completed = [...character.options].filter(option => mastered.has(option.value)).length;
   levelProgress.textContent = `${completed} of ${character.options.length} written from memory.`;
  }

  function refreshAccount(){
   level.disabled = levelButton.disabled = !account;
   for(const option of level.options)option.disabled = !account || Number(option.value) > account.cap;
   if(account){
    if(Number(level.value) > account.cap)level.value = "1";
    loadLevel();
   }else{
    levelRequest?.abort();
    levelRequest = undefined;
    character.replaceChildren();
    character.disabled = true;
    levelProgress.textContent = "";
    levelStatus.textContent = "Connect WaniKani below to choose a level. Free accounts can access levels 1–3.";
    loadCharacter();
   }
  }

  async function loadLevel(){
   const chosen = Number(level.value);
   if(!account || chosen < 1 || chosen > Math.min(account.cap, lastLevel))return;
   levelRequest?.abort();
   const controller = levelRequest = new AbortController();
   levelButton.disabled = true;
   character.disabled = true;
   character.replaceChildren();
   loadCharacter();
   levelProgress.textContent = "";
   levelStatus.textContent = `Loading level ${chosen}…`;
   try{
    if(!levelCache.has(chosen)){
     const query = new URLSearchParams({types:"kanji", levels:String(chosen), hidden:"false"});
     const results = await wanikani("subjects?" + query, account.token, controller.signal);
     if(controller.signal.aborted)return;
     const kanji = results.map(item => item.data)
      .filter(item => item.level === chosen && /^\p{Script=Han}$/u.test(item.characters))
      .sort((a,b) => a.lesson_position - b.lesson_position);
     levelCache.set(chosen, kanji);
    }
    const kanji = levelCache.get(chosen);
    for(const subject of kanji){
     const reading = subject.readings?.find(item => item.primary)?.reading;
     const meaning = subject.meanings?.find(item => item.primary)?.meaning;
     subjects.set(subject.characters, subject);
     const option = new Option("", subject.characters);
     option.dataset.prompt = [reading, meaning].filter(Boolean).join(" · ");
     character.add(option);
    }
    character.disabled = !kanji.length;
    levelStatus.textContent = kanji.length ? `Level ${chosen} · ${kanji.length} kanji.${account.cap < lastLevel ? " Levels 4–27 require a paid WaniKani account." : ""}` :
     "WaniKani returned no kanji for this level.";
    updateCharacterLabels();
    updateLevelProgress();
    loadCharacter();
   }catch(error){
    if(!controller.signal.aborted)levelStatus.textContent = error instanceof TypeError ?
     "Couldn’t reach WaniKani. Try loading this level again." : error.message;
   }finally{
    if(levelRequest === controller){
     levelRequest = undefined;
     levelButton.disabled = false;
    }
   }
  }

  async function loadCharacter(){
   const requestId = ++loadId;
   clearMnemonics();
   next.disabled = reset.disabled = true;
   if(!character.value){
    grid.load("");
    return;
   }
   await grid.load(character.value);
   if(requestId === loadId){
    next.disabled = character.selectedIndex >= character.options.length - 1;
    reset.disabled = false;
   }
  }

  reset.onclick = () => grid.hasGuide() ? grid.restart() : loadCharacter();
  next.onclick = () => {
   character.selectedIndex++;
   loadCharacter();
  };
  character.onchange = loadCharacter;
  mode.onchange = () => {
   updateCharacterLabels();
   grid.setTracing(mode.value === "trace");
  };
  if(level){
   levelButton.onclick = level.onchange = loadLevel;
   refreshAccount();
  }else loadCharacter();
  return () => {
   loadId++;
   grid.cancel();
   levelRequest?.abort();
   clearMnemonics();
  };
 }

 return {markup, mount};
})();
