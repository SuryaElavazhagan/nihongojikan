"use strict";

const kanjiWriting = (() => {
 const svgNamespace = "http://www.w3.org/2000/svg";
 const kanjiVG = "https://raw.githubusercontent.com/KanjiVG/kanjivg/9b39713b8901dbd8ac7fc69d27935168e3e44553/kanji/";
 const api = "https://api.wanikani.com/v2/";
 const diagrams = new Map();
 const subjects = new Map();
 let account;

 function markup(lesson){
  return `<section class="panel writing-studio" id="writing-studio">
   <h2>Kanji handwriting</h2>
   <div class="writing-options">
    <label for="writing-character">Kanji</label>
    <select id="writing-character" class="picker">${lesson.words.split("\n").map(row => {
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
     <svg class="writing-pad" viewBox="0 0 109 109" role="img" aria-label="Kanji writing grid">
      <path class="writing-grid" d="M0 54.5H109M54.5 0V109"/>
      <g data-guides></g><g data-accepted></g><circle data-start r="2.4" visibility="hidden"/>
      <path data-ink/>
     </svg>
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

 async function strokePaths(kanji){
  if(!diagrams.has(kanji)){
   const code = kanji.codePointAt(0).toString(16).padStart(5, "0");
   const response = await fetch(kanjiVG + code + ".svg");
   if(!response.ok)throw new Error("Stroke guide unavailable");
   const svg = new DOMParser().parseFromString(await response.text(), "image/svg+xml");
   const paths = [...svg.querySelectorAll('g[id^="kvg:StrokePaths"] path')].map(path => path.getAttribute("d"));
   if(!paths.length || paths.some(path => !path))throw new Error("Stroke guide unavailable");
   diagrams.set(kanji, paths);
  }
  return diagrams.get(kanji);
 }

 const distance = (a,b) => Math.hypot(a.x - b.x, a.y - b.y);

 function matchesStroke(points, guide){
  if(points.length < 2)return false;
  const guideLength = guide.getTotalLength();
  const lengths = [0];
  for(let i = 1; i < points.length; i++)lengths.push(lengths[i-1] + distance(points[i-1], points[i]));
  const drawnLength = lengths.at(-1);
  if(drawnLength === 0 || drawnLength < guideLength * .45 || drawnLength > guideLength * 2.1 + 2)return false;
  const endpointTolerance = Math.min(13, 4 + guideLength * .18);
  if(distance(points[0], guide.getPointAtLength(0)) > endpointTolerance ||
     distance(points.at(-1), guide.getPointAtLength(guideLength)) > endpointTolerance)return false;
  let totalError = 0;
  let index = 1;
  const samples = 16;
  for(let i = 0; i <= samples; i++){
   const fraction = i / samples;
   const position = drawnLength * fraction;
   while(index < lengths.length - 1 && lengths[index] < position)index++;
   const weight = (position - lengths[index - 1]) / (lengths[index] - lengths[index - 1]);
   const point = {
    x: points[index - 1].x + weight * (points[index].x - points[index - 1].x),
    y: points[index - 1].y + weight * (points[index].y - points[index - 1].y)
   };
   totalError += distance(point, guide.getPointAtLength(guideLength * fraction));
  }
  return totalError / (samples + 1) <= Math.min(10, 4 + guideLength * .11);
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

 function mountMnemonics(panel, character){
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
    account = {token, cap};
    clear();
    load.focus();
    load.click();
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
   if(!account || request)return;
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
   clear();
   tokenField.focus();
  };
  clear();
  return clear;
 }

 function mount(panel){
  const character = panel.querySelector("#writing-character");
  const mode = panel.querySelector("#writing-mode");
  const pad = panel.querySelector("svg");
  const guides = pad.querySelector("[data-guides]");
  const accepted = pad.querySelector("[data-accepted]");
  const startDot = pad.querySelector("[data-start]");
  const ink = pad.querySelector("[data-ink]");
  const help = panel.querySelector("[data-writing-help]");
  const status = panel.querySelector("[data-writing-status]");
  const reset = panel.querySelector("[data-reset-strokes]");
  const next = panel.querySelector("[data-next-kanji]");
  const clearMnemonics = mountMnemonics(panel, character);
  let paths = [];
  let stroke = 0;
  let points = [];
  let pointer;
  let loadId = 0;

  function clearInk(){
   pointer = undefined;
   points = [];
   ink.removeAttribute("d");
  }

  function updateGuide(){
   const tracing = mode.value === "trace";
   guides.classList.toggle("writing-hidden-guide", !tracing);
   guides.querySelector(".writing-next-stroke")?.classList.remove("writing-next-stroke");
   paths[stroke]?.classList.add("writing-next-stroke");
   startDot.setAttribute("visibility", tracing && paths[stroke] ? "visible" : "hidden");
   if(tracing && paths[stroke]){
    const point = paths[stroke].getPointAtLength(0);
    startDot.setAttribute("cx", point.x);
    startDot.setAttribute("cy", point.y);
   }
  }

  function restart(){
   stroke = 0;
   accepted.replaceChildren();
   clearInk();
   updateGuide();
   help.textContent = mode.value === "trace" ? "Start at the dot and trace the highlighted stroke." :
    "Write the selected kanji in stroke order. Each correct stroke stays on the grid.";
   if(paths.length)status.textContent = `0 of ${paths.length} strokes.`;
  }

  async function loadCharacter(){
   const requestId = ++loadId;
   clearMnemonics();
   paths = [];
   guides.replaceChildren();
   restart();
   next.disabled = true;
   status.textContent = "Loading stroke guide…";
   try{
    const data = await strokePaths(character.value);
    if(requestId !== loadId)return;
    paths = data.map(d => {
     const path = document.createElementNS(svgNamespace, "path");
     path.setAttribute("d", d);
     return path;
    });
    guides.replaceChildren(...paths);
    restart();
   }catch{
    if(requestId === loadId)status.textContent = "Couldn’t load the stroke guide. Select another kanji or try again.";
   }finally{
    if(requestId === loadId)next.disabled = character.selectedIndex >= character.options.length - 1;
   }
  }

  function addPoint(event){
   const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(pad.getScreenCTM().inverse());
   if(points.length && distance(point, points.at(-1)) < .5)return;
   points.push(point);
   ink.setAttribute("d", "M" + points.map(p => `${p.x},${p.y}`).join("L"));
  }

  pad.onpointerdown = event => {
   if(pointer !== undefined || !paths[stroke] || event.button !== 0)return;
   pad.setPointerCapture(event.pointerId);
   pointer = event.pointerId;
   addPoint(event);
  };
  pad.onpointermove = event => {
   if(event.pointerId === pointer)addPoint(event);
  };
  pad.onpointerup = event => {
   if(event.pointerId !== pointer)return;
   addPoint(event);
   if(matchesStroke(points, paths[stroke])){
    const drawn = document.createElementNS(svgNamespace, "path");
    drawn.setAttribute("d", ink.getAttribute("d"));
    accepted.append(drawn);
    stroke++;
    status.textContent = stroke === paths.length ? `Complete. ${stroke} strokes correct.` : `${stroke} of ${paths.length} strokes.`;
    updateGuide();
   }else{
    status.textContent = `Try stroke ${stroke + 1} again. Check its shape, order, and direction.`;
   }
   clearInk();
  };
  pad.onpointercancel = pad.onlostpointercapture = event => {
   if(event.pointerId === pointer)clearInk();
  };

  reset.onclick = () => paths.length ? restart() : loadCharacter();
  next.onclick = () => {
   character.selectedIndex++;
   loadCharacter();
  };
  character.onchange = loadCharacter;
  mode.onchange = () => {
   for(const option of character.options){
    option.textContent = mode.value === "trace" ? option.value + " · " + option.dataset.prompt : option.dataset.prompt;
   }
   restart();
  };
  loadCharacter();
  return () => {
   loadId++;
   clearMnemonics();
  };
 }

 return {markup, mount};
})();
