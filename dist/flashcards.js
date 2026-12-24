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

 // Kanji spellings from the course vocabulary, keyed by kana reading, so
 // kana-only cards (Lessons 1–9) also accept the usual kanji spelling.
 let kanjiByReading;
 function kanjiFor(reading){
  if(!kanjiByReading){
   kanjiByReading = new Map();
   const lists = typeof lessonVocabulary === "undefined" ? [] : lessonVocabulary;
   for(const rows of lists)for(const row of rows.split("\n")){
    const [kana, spelling, , extra = ""] = row.split("|");
    const key = spellingKey(kana || "");
    if(!key)continue;
    if(!kanjiByReading.has(key))kanjiByReading.set(key, new Set());
    for(const form of [spelling, ...extra.split(",")])if(form)kanjiByReading.get(key).add(form);
   }
  }
  return [...(kanjiByReading.get(spellingKey(reading)) || [])];
 }

 function acceptedSpellings(japanese, reading){
  const forms = [japanese, reading].filter(Boolean);
  return new Set([...forms, ...forms.flatMap(form => spellingForms(form).flatMap(kanjiFor))]
   .flatMap(spellingForms));
 }

 const lessonKey = "kotoba-flashcard-lessons-v1";
 const modes = {
  read: "Japanese → English",
  recall: "English → Japanese",
  listen: "Japanese → Japanese"
 };

 function mount(panel){
  readProgress();
  const settings = panel.querySelector("form");
  const review = panel.querySelector("[data-flashcard]");
  const message = panel.querySelector("[data-deck-status]");
  const startButton = settings.querySelector('[type="submit"]');
  const listButton = settings.querySelector("[data-vocab-list]");
  const vocabulary = panel.querySelector("[data-deck-vocabulary]");
  const lessonBoxes = [...settings.querySelectorAll('input[name="lesson"]')];
  const speech = window.speechSynthesis;
  const lessonLabel = number => number === 0 ? "Before Lesson 1" : "Lesson " + number;
  let queue = [];
  let current;
  let total = 0;
  let revealed = false;
  let active = true;
  let browsing = false;

  let savedLessons = ["1"];
  try{
   const saved = JSON.parse(localStorage.getItem(lessonKey));
   if(Array.isArray(saved))savedLessons = saved.map(String);
  }catch{}
  lessonBoxes.forEach(box => box.checked = savedLessons.includes(box.value));

  function selectedLessons(){
   return new Set(lessonBoxes.filter(box => box.checked).map(box => Number(box.value)));
  }
  function lessonsChanged(){
   try{localStorage.setItem(lessonKey, JSON.stringify(lessonBoxes.filter(box => box.checked).map(box => box.value)))}catch{}
   if(browsing)withDeck(showVocabulary);
  }
  lessonBoxes.forEach(box => box.onchange = lessonsChanged);
  settings.querySelectorAll("[data-lessons]").forEach(button => button.onclick = () => {
   lessonBoxes.forEach(box => box.checked = button.dataset.lessons === "all");
   lessonsChanged();
  });

  function japaneseVoice(){
   return speech?.getVoices().find(voice => /^ja(-|_|$)/i.test(voice.lang));
  }
  speech?.getVoices();

  function say(text){
   const status = review.querySelector("[data-speech-status]");
   if(!speech || !window.SpeechSynthesisUtterance){
    if(status)status.textContent = "Audio is unavailable in this browser. Reveal the answer to see the word.";
    return;
   }
   speech.cancel();
   const utterance = new SpeechSynthesisUtterance(text);
   utterance.lang = "ja-JP";
   utterance.rate = 0.85;
   const voice = japaneseVoice();
   if(voice)utterance.voice = voice;
   else if(status && speech.getVoices().length)status.textContent = "No Japanese voice found. Install one in your device’s speech settings.";
   speech.speak(utterance);
  }

  function showCard(){
   speech?.cancel();
   current = queue.shift();
   revealed = false;
   if(!current){
    settings.hidden = false;
    review.innerHTML = "";
    message.textContent = "Round complete. " + total + " cards reviewed.";
    startButton.focus();
    return;
   }
   const {lesson, japanese, reading, english, mode} = current;
   const writes = mode !== "read";
   const japaneseText = '<span class="jp" lang="ja">' + escapeHtml(japanese) + '</span>' +
    (reading && reading !== japanese ? '<span class="flashcard-reading" lang="ja">' + escapeHtml(reading) + '</span>' : "");
   const englishText = escapeHtml(english);
   const prompt = mode === "read" ? japaneseText : mode === "recall" ? englishText
    : '<button type="button" class="btn flashcard-play" data-play>▶ Play word</button>';
   const answerText = mode === "read" ? englishText : mode === "recall" ? japaneseText
    : japaneseText + '<span class="flashcard-meaning">' + englishText + '</span>';
   review.innerHTML = `
    <div class="between sub"><span>${lessonLabel(lesson)} · ${modes[mode]}</span>
     <span>${total - queue.length} of ${total}</span></div>
    <h2 class="flashcard-prompt" tabindex="-1">${prompt}</h2>
    ${mode === "listen" ? '<p class="sub" role="status" data-speech-status></p>' : ""}
    ${writes ? `<label class="flashcard-spelling" for="flashcard-spelling">Write it in hiragana, katakana, or kanji <span class="sub">(optional)</span></label>
     <input id="flashcard-spelling" class="field" type="text" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false">` : ""}
    <button type="button" class="btn" data-reveal>Show answer</button>
    <div data-answer hidden>
     <p class="flashcard-answer" tabindex="-1">${answerText}</p>
     <p class="flashcard-grade" role="status"></p>
     <div class="flashcard-ratings" aria-label="Rate this card" role="group">
      ${Object.entries(ratings).map(([key, rating]) =>
       `<button type="button" class="btn ghost" data-rating="${key}">${rating.label}</button>`).join("")}
     </div>
    </div>
    <button type="button" class="flashcard-exit textlink">End review</button>`;
   const reveal = review.querySelector("[data-reveal]");
   const spelling = review.querySelector("#flashcard-spelling");
   const play = review.querySelector("[data-play]");
   if(play){
    play.onclick = () => say(reading || japanese);
    say(reading || japanese);
    (spelling || play).focus();
   }else review.querySelector("h2").focus();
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
      const correct = acceptedSpellings(japanese, reading).has(spellingKey(spelling.value));
      const result = answer.querySelector(".flashcard-grade");
      result.textContent = correct ? "Correct spelling." : "Incorrect spelling.";
      result.classList.toggle("wrong", !correct);
     }
    }
    answer.querySelector("p").focus();
   };
   review.querySelectorAll("[data-rating]").forEach(button => {
    button.onclick = () => rate(button.dataset.rating);
   });
   review.querySelector(".flashcard-exit").onclick = () => {
    speech?.cancel();
    current = undefined;
    revealed = false;
    queue = [];
    review.innerHTML = "";
    settings.hidden = false;
    startButton.focus();
   };
  }

  function rate(rating){
   if(!current || !revealed)return;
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
   const lessons = selectedLessons();
   if(!lessons.size){
    message.textContent = "Select at least one lesson.";
    return;
   }
   startButton.disabled = listButton.disabled = true;
   message.textContent = "Loading deck…";
   try{
    const notes = await loadDeck();
    if(!active)return;
    message.textContent = "";
    action(notes.filter(note => lessons.has(note[1])));
   }catch{
    if(active)message.textContent = "Couldn’t load the deck. Check your connection and try again.";
   }finally{
    startButton.disabled = listButton.disabled = false;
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
  settings.onsubmit = event => {
   event.preventDefault();
   withDeck(notes => {
    readProgress();
    const now = Date.now();
    const direction = settings.elements.direction.value;
    const chosen = direction === "mixed" ? Object.keys(modes) : [direction];
    queue = notes.flatMap(([guid, lesson, japanese, reading, english]) =>
     chosen.map(mode => ({id: guid + "/" + mode, lesson, japanese, reading, english, mode})));
    // Shuffle first so a round draws from every selected lesson; the stable
    // sort then puts overdue cards ahead of new ones.
    queue = shuffle(queue)
     .filter(card => (progress[card.id]?.due ?? now) <= now)
     .sort((a, b) => (progress[a.id]?.due ?? now) - (progress[b.id]?.due ?? now))
     .slice(0, 20);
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
   speech?.cancel();
  };
 }

 return {mount};
})();
