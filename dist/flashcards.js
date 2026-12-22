"use strict";

const flashcardReview = (() => {
 const deckUrl = "genki-flashcards.json";
 const progressKey = "kotoba-flashcards-v1";
 const day = 86400000;
 const ratings = {
  fail: {label: "Fail", days: () => 0},
  hard: {label: "Hard", days: interval => Math.max(1, Math.ceil(interval * 1.2))},
  good: {label: "Good", days: interval => Math.max(3, Math.ceil(interval * 2))},
  easy: {label: "Easy", days: interval => Math.max(7, Math.ceil(interval * 3))}
 };
 let deckRequest;
 let progress = {};
 let storageFailed = false;

 function loadDeck(){
  deckRequest ??= fetch(deckUrl).then(async response => {
   if(!response.ok)throw new Error("Deck unavailable");
   const notes = await response.json();
   if(!Array.isArray(notes) || !notes.length)throw new Error("Deck unavailable");
   return notes;
  }).catch(error => {
   deckRequest = undefined;
   throw error;
  });
  return deckRequest;
 }

 function readProgress(){
  if(storageFailed)return;
  try{
   const saved = JSON.parse(localStorage.getItem(progressKey));
   if(saved && typeof saved === "object" && !Array.isArray(saved))progress = saved;
  }catch{}
 }

 function spellingForms(source){
  const optional = /\(([^()]*)\)/;
  function expand(form){
   const match = form.match(optional);
   if(!match)return [form];
   const before = form.slice(0, match.index);
   const after = form.slice(match.index + match[0].length);
   return ["", ...match[1].split("/")].flatMap(part => expand(before + part + after));
  }
  return source.normalize("NFKC").split(/\/(?![^()]*\))/)
   .flatMap(expand).map(spellingKey).filter(Boolean);
 }

 function spellingKey(value){
  return normal(value).replace(/[〜~・,]/g, "");
 }

 function mount(panel){
  readProgress();
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const settings = panel.querySelector("form");
  const review = panel.querySelector("[data-flashcard]");
  const message = panel.querySelector("[data-deck-status]");
  const voiceStart = settings.querySelector('[value="voice"]');
  const buttonStart = settings.querySelector('[value="buttons"]');
  const listButton = settings.querySelector("[data-vocab-list]");
  const vocabulary = panel.querySelector("[data-deck-vocabulary]");
  const lessonPicker = settings.elements.lesson;
  let voiceEnabled = false;
  let start = voiceStart;
  const lessonLabel = number => number === 0 ? "Before Lesson 1" : "Lesson " + number;
  if(!Recognition){
   voiceStart.hidden = true;
   buttonStart.classList.remove("ghost");
   buttonStart.textContent = "Start review";
   start = buttonStart;
   panel.querySelector("[data-voice-availability]").textContent = "Voice ratings are unavailable in this browser. Use the rating buttons.";
  }
  let queue = [];
  let current;
  let total = 0;
  let revealed = false;
  let microphone;
  let active = true;
  let browsing = false;

  function stopListening(){
   const listening = microphone;
   microphone = undefined;
   if(listening)listening.abort();
  }

  function listen(){
   if(!Recognition || microphone || !revealed)return;
   const status = review.querySelector("[data-voice-status]");
   const button = review.querySelector("[data-listen]");
   const listening = new Recognition();
   microphone = listening;
   listening.lang = "en-US";
   listening.interimResults = false;
   button.disabled = true;
   status.textContent = "Starting microphone…";

   function finish(text){
    if(microphone !== listening)return;
    microphone = undefined;
    listening.abort();
    status.textContent = text;
    button.disabled = false;
   }

   listening.onstart = () => {
    if(microphone === listening)status.textContent = "Listening… Say Fail, Hard, Good, or Easy.";
   };
   listening.onresult = event => {
    if(microphone !== listening)return;
    const spoken = event.results[event.resultIndex][0].transcript.trim().toLowerCase().replace(/[.!?]+$/, "");
    if(Object.hasOwn(ratings, spoken))rate(spoken);
    else finish("Say one rating: Fail, Hard, Good, or Easy. Tap Listen to try again.");
   };
   listening.onerror = event => finish(event.error === "not-allowed" || event.error === "service-not-allowed"
    ? "Microphone access is unavailable. You can use the rating buttons."
    : "Voice rating unavailable. Try Listen again or use the buttons.");
   listening.onend = () => finish("No rating heard. Tap Listen to try again.");
   try{listening.start()}
   catch{finish("Couldn’t start the microphone. Use the rating buttons or try Listen again.")}
  }

  function showCard(){
   current = queue.shift();
   revealed = false;
   if(!current){
    settings.hidden = false;
    review.innerHTML = "";
    message.textContent = "Round complete. " + total + " cards reviewed.";
    start.focus();
    return;
   }
   const {lesson, japanese, reading, english, recall} = current;
   const japaneseText = '<span class="jp" lang="ja">' + escapeHtml(japanese) + '</span>' +
    (reading && reading !== japanese ? '<span class="flashcard-reading" lang="ja">' + escapeHtml(reading) + '</span>' : "");
   const englishText = escapeHtml(english);
   review.innerHTML = `
    <div class="between sub"><span>${lessonLabel(lesson)} · ${recall ? "English → Japanese" : "Japanese → English"}</span>
     <span>${total - queue.length} of ${total}</span></div>
    <h2 class="flashcard-prompt" tabindex="-1">${recall ? englishText : japaneseText}</h2>
    ${recall ? `<label class="flashcard-spelling" for="flashcard-spelling">Type the Japanese spelling <span class="sub">(optional)</span></label>
     <input id="flashcard-spelling" class="field" type="text" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false">` : ""}
    <button type="button" class="btn" data-reveal>Show answer</button>
    <div data-answer hidden>
     <p class="flashcard-answer" tabindex="-1">${recall ? japaneseText : englishText}</p>
     <p class="flashcard-grade" role="status"></p>
     <div class="flashcard-ratings" aria-label="Rate this card" role="group">
      ${Object.entries(ratings).map(([key, rating]) =>
       `<button type="button" class="btn ghost" data-rating="${key}">${rating.label}</button>`).join("")}
     </div>
     ${Recognition ? '<button type="button" class="btn ghost" data-listen>Listen for rating</button><p class="sub" role="status" data-voice-status></p>' : ""}
    </div>
    <button type="button" class="flashcard-exit textlink">End review</button>`;
   review.querySelector("h2").focus();
   const reveal = review.querySelector("[data-reveal]");
   const spelling = review.querySelector("#flashcard-spelling");
   if(spelling)spelling.onkeydown = event => {
    if(event.key === "Enter" && !event.isComposing && event.keyCode !== 229){
     event.preventDefault();
     reveal.click();
    }
   };
   reveal.onclick = () => {
    revealed = true;
    reveal.hidden = true;
    const answer = review.querySelector("[data-answer]");
    answer.hidden = false;
    if(spelling){
     spelling.readOnly = true;
     if(spelling.value.trim()){
      const accepted = [...spellingForms(japanese), ...spellingForms(reading)];
      const correct = accepted.includes(spellingKey(spelling.value));
      const result = answer.querySelector(".flashcard-grade");
      result.textContent = correct ? "Correct spelling." : "Incorrect spelling.";
      result.classList.toggle("wrong", !correct);
     }
    }
    answer.querySelector("p").focus();
    if(voiceEnabled)listen();
   };
   review.querySelectorAll("[data-rating]").forEach(button => {
    button.onclick = () => rate(button.dataset.rating);
   });
   const listenButton = review.querySelector("[data-listen]");
   if(listenButton)listenButton.onclick = listen;
   review.querySelector(".flashcard-exit").onclick = () => {
    stopListening();
    current = undefined;
    revealed = false;
    queue = [];
    review.innerHTML = "";
    settings.hidden = false;
    start.focus();
   };
  }

  function rate(rating){
   if(!current || !revealed)return;
   stopListening();
   readProgress();
   const interval = Math.min(365, ratings[rating].days(progress[current.id]?.interval || 0));
   progress[current.id] = {interval, due: Date.now() + interval * day};
   try{localStorage.setItem(progressKey, JSON.stringify(progress))}
   catch{
    storageFailed = true;
    panel.querySelector("[data-progress-status]").textContent = "Browser storage is unavailable. Review progress lasts for this visit.";
   }
   if(rating === "fail")queue.push(current);
   showCard();
  }

  async function withDeck(action){
   if(listButton.disabled)return;
   voiceStart.disabled = buttonStart.disabled = listButton.disabled = true;
   message.textContent = "Loading deck…";
   try{
    const notes = await loadDeck();
    if(!active)return;
    message.textContent = "";
    const selected = lessonPicker.value;
    action(selected === "all" ? notes : notes.filter(note => note[1] === Number(selected)));
   }catch{
    if(active)message.textContent = "Couldn’t load the deck. Check your connection and try again.";
   }finally{
    voiceStart.disabled = buttonStart.disabled = listButton.disabled = false;
   }
  }

  function showVocabulary(notes){
   const groups = new Map();
   for(const note of notes){
    const lesson = note[1];
    if(!groups.has(lesson))groups.set(lesson, []);
    groups.get(lesson).push(note);
   }
   vocabulary.innerHTML = `<h2 tabindex="-1">Vocabulary list</h2><p class="sub">${notes.length} entries</p>` +
    [...groups].map(([lesson, words]) => `
     <section class="deck-word-group"><h3>${lessonLabel(lesson)}</h3><ul>
      ${words.map(([, , japanese, reading, english]) => `<li>
       <span lang="ja"><strong>${escapeHtml(japanese)}</strong>
        ${reading && reading !== japanese ? `<small>${escapeHtml(reading)}</small>` : ""}</span>
       <span>${escapeHtml(english)}</span></li>`).join("")}
     </ul></section>`).join("");
  }

  listButton.onclick = () => withDeck(notes => {
   browsing = true;
   showVocabulary(notes);
   vocabulary.querySelector("h2").focus();
  });
  lessonPicker.onchange = () => {
   if(browsing)withDeck(showVocabulary);
  };

  settings.onsubmit = event => {
   event.preventDefault();
   start = event.submitter || start;
   voiceEnabled = start === voiceStart;
   withDeck(notes => {
    readProgress();
    const now = Date.now();
    const direction = settings.elements.direction.value;
    const directions = direction === "both" ? [false, true] : [direction === "recall"];
    queue = notes.flatMap(([guid, lesson, japanese, reading, english]) =>
     directions.map(recall => ({id: guid + (recall ? "/recall" : "/read"), lesson, japanese, reading, english, recall})))
     .filter(card => (progress[card.id]?.due ?? now) <= now)
     .sort((a, b) => (progress[a.id]?.due ?? now) - (progress[b.id]?.due ?? now))
     .slice(0, 20);
    if(direction === "both")queue = shuffle(queue);
    total = queue.length;
    message.textContent = total ? "" : "No cards are due for this selection.";
    if(total){
     browsing = false;
     vocabulary.innerHTML = "";
     settings.hidden = true;
     showCard();
    }
   });
  };

  return () => {
   active = false;
   stopListening();
  };
 }

 return {mount};
})();
