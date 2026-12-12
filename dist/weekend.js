"use strict";

const weekendSections={
 writing:["Hiragana writing","Type the Japanese answer in hiragana. Spaces are optional."],
 vocabulary:["Vocabulary","Choose the best reading, spelling, or word for each question."],
 grammar:["Grammar","Choose the missing form or the choice that belongs in the ★ position."],
 reading:["Reading","Read the passages and notices, then choose the best answers."],
 listening:["Listening","Play each clip and choose the best answer. You can replay the audio."]
};
const weekendLearners={"1":"Learner 1","2":"Learner 2"};
const weekendStoragePrefix="kotoba-weekend-v1";
const weekendMemory=new Map();
let weekendStorageWarning=false;

function weekendRead(key,fallback){
 if(weekendMemory.has(key))return weekendMemory.get(key);
 try{
  return JSON.parse(localStorage.getItem(key)) ?? fallback;
 }catch{
  weekendStorageWarning=true;
  return fallback;
 }
}
function weekendSave(key,value){
 try{
  localStorage.setItem(key,JSON.stringify(value));
  weekendMemory.delete(key);
 }catch{
  weekendMemory.set(key,value);
  weekendStorageWarning=true;
 }
}
const weekendLearnerKey=weekendStoragePrefix+":learner";
const weekendRecordKey=(learner,test)=>`${weekendStoragePrefix}:${learner}:${test.id}`;
const weekendRecord=key=>weekendRead(key,{draft:null,results:[]});
const weekendCount=test=>Object.values(test.sections).reduce((sum,items)=>sum+items.length,0);
const weekendAnswerKey=(section,index)=>section+"-"+index;
const weekendAnswered=(answers,section,items)=>items.filter((_,i)=>answers[weekendAnswerKey(section,i)]?.trim()).length;
const weekendDate=number=>new Date(number).toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"});

function weekendCorrect(question,response){
 if(question.options)return response===String(question.answer);
 const kana=(response||"").normalize("NFC").replace(/\s+/g,"");
 return /^[ぁ-ゖゝゞ]+$/.test(kana)&&question.answer.split("/").includes(kana);
}

function weekendScore(test,answers){
 return Object.fromEntries(Object.entries(test.sections).map(([section,items])=>[
  section,items.filter((question,index)=>weekendCorrect(question,answers[weekendAnswerKey(section,index)])).length
 ]));
}

function weekendTotal(scores){
 return Object.values(scores).reduce((sum,count)=>sum+count,0);
}

function weekendLanding(learner){
 return `<div class="eyebrow">Genki I + Minna no Nihongo I</div><h1>Weekend tests</h1>
 <p class="intro">N5 practice after your study session. Choose a learner to keep your attempts separate on this browser.</p>
 <label class="weekend-select">Learner <select id="weekend-learner">${Object.entries(weekendLearners).map(([key,label])=>
  `<option value="${key}" ${key===learner?"selected":""}>${label}</option>`).join("")}</select></label>
 <div class="sectionhead"><h2>December 12–13, 2026</h2></div>
 <div class="notes">${weekendTests.map(test=>{
  const record=weekendRecord(weekendRecordKey(learner,test));
  const status=record.draft?`${Object.values(record.draft.answers).filter(answer=>answer.trim()).length}/${weekendCount(test)} answered`
   :record.results.length?`Latest score ${weekendTotal(record.results[0].scores)}/${weekendCount(test)}`:"";
  return `<section class="panel"><h3>${test.title}</h3><p>${test.topic}</p>
   <p class="sub">${weekendCount(test)} questions · 35–45 min${status?" · "+status:""}</p>
   ${link("weekend/"+test.id,record.draft?"Resume or review":"Open test")}</section>`;
 }).join("")}</div>`;
}

function weekendOverview(test,learner,record){
 const route="weekend/"+test.id;
 const draft=record.draft;
 return `${back("weekend","All weekend tests")}<div class="eyebrow">${weekendLearners[learner]} · N5 practice</div>
 <h1>${test.title}</h1><p class="intro">${test.topic} · ${weekendCount(test)} questions · 35–45 min</p>
 <div class="panel"><div class="practice-stats">${Object.entries(test.sections).map(([id,items])=>
  `<div><b>${weekendSections[id][0]}</b><span>${draft?weekendAnswered(draft.answers,id,items)+"/":""}${items.length} questions${draft?" answered":""}</span></div>`).join("")}</div>
 <p>Answers are saved as you go. You can revisit any section and see scores and explanations after you submit.</p>
 ${draft?link(route+"/"+draft.section,"Resume test"):`<button class="btn" id="weekend-start">${record.results.length?"Start another attempt":"Start test"}</button>`}</div>
 ${record.results.length?`<div class="sectionhead"><h2>Past results</h2></div><div class="lessonlist">${record.results.map(result=>
  `<a class="lessonrow weekend-history" href="#${route}/results/${result.id}"><strong>${weekendDate(result.completedAt)}</strong><span>${weekendTotal(result.scores)}/${weekendCount(test)} correct</span></a>`).join("")}</div>`:""}`;
}

function weekendQuestion(question,value,id,index,writing,showContext){
 const body=`<legend><b>${index+1}.</b> <span lang="${writing||/^[A-Za-z]/.test(question.prompt)?"en":"ja"}">${question.prompt}</span></legend>
  ${question.audio?`<audio controls preload="none" aria-label="Listening question ${index+1}" src="${question.audio}"></audio>`:""}`;
 const input=writing?`<input id="${id}" name="${id}" class="field" aria-label="Hiragana answer for question ${index+1}" lang="ja" autocomplete="off" autocapitalize="none" spellcheck="false" value="${escapeHtml(value)}">`
  :`<div class="weekend-options">${question.options.map((option,choice)=>
   `<label><input type="radio" name="${id}" value="${choice}" ${value===String(choice)?"checked":""}><span>${option}</span></label>`).join("")}</div>`;
 return `${showContext?`<div class="panel weekend-passage" lang="ja">${question.context}</div>`:""}<fieldset class="panel weekend-question">${body}${input}</fieldset>`;
}

function weekendAttempt(test,learner,draft,section){
 const route="weekend/"+test.id;
 const sections=Object.keys(test.sections);
 const index=sections.indexOf(section);
 const writing=section==="writing";
 const items=test.sections[section];
 return `${back(route,"Test overview")}<div class="eyebrow">${test.title} · ${weekendLearners[learner]}</div><h1>${weekendSections[section][0]}</h1>
 <nav class="actions weekend-sections" aria-label="Test sections">${sections.map(id=>
  `<a href="#${route}/${id}" class="btn ${id===section?"":"ghost"}" ${section===id?'aria-current="step"':""}>${weekendSections[id][0]}</a>`).join("")}</nav>
 <p class="intro">${weekendSections[section][1]} <span id="weekend-progress" role="status">${weekendAnswered(draft.answers,section,items)}/${items.length} answered</span></p>
 <form id="weekend-form">${items.map((question,i)=>{
  const id=weekendAnswerKey(section,i);
  return weekendQuestion(question,draft.answers[id]||"",id,i,writing,question.context&&question.context!==items[i-1]?.context);
 }).join("")}</form>
 <div class="actions">${index?link(route+"/"+sections[index-1],"Previous section","btn ghost"):""}
 ${index<sections.length-1?link(route+"/"+sections[index+1],"Next section"):link(route+"/submit","Review and submit")}</div>`;
}

function weekendSubmitPage(test,learner,draft){
 const route="weekend/"+test.id;
 const unanswered=weekendCount(test)-Object.entries(test.sections).reduce((count,[id,items])=>count+weekendAnswered(draft.answers,id,items),0);
 return `${back(route+"/"+draft.section,"Back to the test")}<div class="eyebrow">${weekendLearners[learner]} · ${test.title}</div>
 <h1>Submit your test</h1><div class="panel"><p>${unanswered?`${unanswered} of ${weekendCount(test)} questions are unanswered and will count as incorrect.`:"You’ve answered every question."}</p>
 <div class="actions"><button id="weekend-submit" class="btn">Submit and see results</button>${link(route,"Test overview","btn ghost")}</div></div>`;
}

function weekendResults(test,learner,result){
 const route="weekend/"+test.id;
 return `${back(route,"Test overview")}<div class="eyebrow">${weekendLearners[learner]} · ${test.title}</div><h1>Test results</h1>
 <div class="panel"><h2>${weekendTotal(result.scores)} / ${weekendCount(test)} correct</h2><p>${weekendDate(result.completedAt)}</p>
 <div class="practice-stats">${Object.entries(result.scores).map(([id,count])=>
  `<div><b>${weekendSections[id][0]}</b><span>${count}/${test.sections[id].length}</span></div>`).join("")}</div></div>
 <div class="sectionhead"><h2>Review answers</h2></div>${Object.entries(test.sections).map(([section,items])=>
  `<details class="panel"><summary>${weekendSections[section][0]} · ${result.scores[section]}/${items.length}</summary>
  ${items.map((question,index)=>{
   const response=result.answers[weekendAnswerKey(section,index)]||"";
   const correct=weekendCorrect(question,response);
   const yourAnswer=question.options?question.options[Number(response)]:escapeHtml(response);
   const solution=question.options?question.options[question.answer]:question.answer.replaceAll("/"," / ");
   const showContext=question.context&&question.context!==items[index-1]?.context;
   return `${showContext?`<p class="weekend-passage" lang="ja">${question.context}</p>`:""}<article class="reviewitem"><p><strong>${index+1}. ${correct?"Correct":"Review"}</strong> · ${question.prompt}</p>
    <p>Your answer · ${response?yourAnswer:"Unanswered"}</p><p>Answer · <b>${solution}</b></p>
    ${question.explanation?`<p>${question.explanation}</p>`:""}${question.transcript?`<p lang="ja">${question.transcript}</p>`:""}</article>`;
  }).join("")}</details>`
 ).join("")}`;
}

function renderWeekend(testId,section,resultId){
 const savedLearner=weekendRead(weekendLearnerKey,"1");
 const learner=Object.hasOwn(weekendLearners,savedLearner)?savedLearner:"1";
 const test=weekendTests.find(item=>item.id===testId);
 if(!test){
  main.innerHTML=weekendLanding(learner);
  main.querySelector("#weekend-learner").onchange=event=>{
   weekendSave(weekendLearnerKey,event.target.value);
   renderWeekend();
  };
  showWeekendStorageStatus();
  return;
 }

 const key=weekendRecordKey(learner,test);
 const record=weekendRecord(key);
 const route="weekend/"+test.id;
 const result=section==="results"?record.results.find(item=>item.id===resultId):null;
 if(result){
  main.innerHTML=weekendResults(test,learner,result);
 }else if(record.draft&&section==="submit"){
  main.innerHTML=weekendSubmitPage(test,learner,record.draft);
  main.querySelector("#weekend-submit").onclick=()=>{
   const latest=weekendRecord(key);
   if(!latest.draft){location.hash=route;return}
   const completedAt=Date.now();
   const {answers,id}=latest.draft;
   const scores=weekendScore(test,answers);
   weekendSave(key,{draft:null,results:[{id,completedAt,answers,scores},...latest.results]});
   location.hash=route+"/results/"+id;
  };
 }else if(record.draft&&Object.hasOwn(test.sections,section)){
  if(record.draft.section!==section){
   record.draft.section=section;
   weekendSave(key,record);
  }
  main.innerHTML=weekendAttempt(test,learner,record.draft,section);
  const form=main.querySelector("#weekend-form");
  form.onsubmit=event=>event.preventDefault();
  form.oninput=event=>{
   const {name,value}=event.target;
   if(!name)return;
   const latest=weekendRecord(key);
   if(latest.draft?.id!==record.draft.id){renderWeekend(testId);return}
   latest.draft.answers[name]=value;
   weekendSave(key,latest);
   main.querySelector("#weekend-progress").textContent=`${weekendAnswered(latest.draft.answers,section,test.sections[section])}/${test.sections[section].length} answered`;
   showWeekendStorageStatus();
  };
 }else{
  main.innerHTML=weekendOverview(test,learner,record);
  const start=main.querySelector("#weekend-start");
  if(start)start.onclick=()=>{
   const latest=weekendRecord(key);
   const first=Object.keys(test.sections)[0];
   if(!latest.draft){
    latest.draft={id:String(Date.now()),section:first,answers:{}};
    weekendSave(key,latest);
   }
   location.hash=route+"/"+latest.draft.section;
  };
 }
 showWeekendStorageStatus();
}

function showWeekendStorageStatus(){
 if(weekendStorageWarning&&!main.querySelector(".weekend-save-warning")){
  main.insertAdjacentHTML("afterbegin",'<p class="alert weekend-save-warning" role="status">Browser storage is unavailable. Your answers and results are available until you close or reload this page.</p>');
 }
}
