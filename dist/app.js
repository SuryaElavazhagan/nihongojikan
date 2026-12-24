"use strict";
const skills = ["particles","sentences","vocab"];
const names = {particles:"Particles",sentences:"Sentence building",vocab:"Vocabulary"};
const taglines = {particles:"Choose the right connection.",sentences:"Build a thought, tile by tile.",vocab:"Recall the words you need."};
const glyphs = {particles:"は",sentences:"文",vocab:"語"};
const icons = {
 particles:'<circle cx="5" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="m8 11 7-4m-7 6 7 4"/>',
 sentences:'<rect x="2" y="4" width="12" height="6" rx="1"/><rect x="8" y="14" width="14" height="6" rx="1"/><path d="M17 7h5M2 17h3"/>',
 vocab:'<path d="M3 4c4-1 7 0 9 2 2-2 5-3 9-2v15c-4-1-7 0-9 2-2-2-5-3-9-2zM12 6v15"/>'
};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`;
const main=document.querySelector("main");
const escapeHtml=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const normal=x=>x.normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s。、.?!！？]/g,"");
const shuffle=list=>{let out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out};
const bank=new Map();
for(const [i,lesson] of lessons.entries()){
 for(const skill of skills){
  if(!lesson[skill])continue;
  lesson[skill]=lesson[skill].split("\n").map((line,index)=>{
   const [a,b,c,d]=line.split("|");
   const item={id:`${i}-${skill}-${index}`,level:i,skill};
   if(skill==="particles")Object.assign(item,{cue:a,prompt:b.replace("＿","（　）"),answers:c.split("/"),why:d});
   if(skill==="sentences")Object.assign(item,{cue:a,tiles:[...b.split(" "),...c.split(" ")],answers:[b,...(d?[d]:[])],why:"Keep particles with their nouns and follow the form requested in the prompt."});
   if(skill==="vocab")Object.assign(item,{cue:c,prompt:"",kana:a,kanji:b,romaji:d,answers:[a,b,d].filter(Boolean),why:`${b?b+" · ":""}${a} (${d}) means “${c}.”`});
   bank.set(item.id,item);return item;
  });
 }
}
// Older saves reference the ten original vocabulary IDs already registered above.
const publisherDecks=["565592882","565592929","565593012","565593526","565593810","565593875","565593914","565594013"];
for(const [level,rows] of lessonVocabulary.entries()){
 lessons[level].vocab=rows.split("\n").map(row=>{
  const [kana,spelling,cue,extra=""]=row.split("|");
  const bare=text=>text.replace(/^～/,"");
  const answers=new Set([kana,spelling,...extra.split(",").filter(Boolean)]);
  for(const form of [...answers]){
   const word=bare(form);
   answers.add(word);
   if(wanakana.isKana(word)){
    answers.add(wanakana.toRomaji(word));
    answers.add(wanakana.toRomaji(word,{convertLongVowelMark:false}));
   }
  }
  const romaji=wanakana.toRomaji(bare(kana));
  const item={id:`g3v-${level}-${kana}-${spelling}`,level,skill:"vocab",kana,kanji:spelling===kana?"":spelling,
   romaji,cue,prompt:"",answers:[...answers],why:`${spelling} (${romaji}) means “${cue}.”`,lessonWord:true};
  bank.set(item.id,item);
  return item;
 }).sort((a,b)=>a.kana.replace(/^～/,"").localeCompare(b.kana.replace(/^～/,""),"ja"));
}
// Match only the authored spellings, readings, and romanizations for each token.
function writtenForm(value){
 return normal(value).replace(/['’・,，]/g,"").replace(/ō/g,"ou").replace(/ū/g,"uu");
}
function tokenSpellings(token){
 const forms=token.split("~");
 const kana=forms.find(form=>wanakana.isKana(form));
 if(kana)forms.push(wanakana.toRomaji(kana));
 const spokenParticles={"は":"wa","へ":"e","を":"o","への":"eno"};
 if(spokenParticles[token])forms.push(spokenParticles[token]);
 return [...new Set(forms.map(writtenForm))];
}
const examBank=examLessons.map((lesson,level)=>Object.fromEntries(skills.map(skill=>{
 const items=lesson[skill].split("\n").map((row,index)=>{
  const [cue,prompt,key,why]=row.split("|");
  const variants=key.split("/").map(answer=>answer.split(" "));
  const item={id:`exam1-${level}-${skill}-${index}`,level,skill,cue,prompt,why,
   written:variants.map(tokens=>tokens.map(tokenSpellings)),
   reading:variants[0].map(token=>token.split("~").find(form=>wanakana.isKana(form))||token.split("~")[0]).join(skill==="particles"?" ":""),
   answers:variants.map(tokens=>tokens.map(token=>token.split("~")[0]).join(skill==="particles"?" ":""))};
  bank.set(item.id,item);
  return item;
 });
 return [skill,items];
})));
function matchesWritten(tokens,input){
 let offsets=new Set([0]);
 for(const forms of tokens){
  const next=new Set();
  for(const offset of offsets){
   for(const form of forms)if(input.startsWith(form,offset))next.add(offset+form.length);
  }
  if(!next.size)return false;
  offsets=next;
 }
 return offsets.has(input.length);
}
const storeKey="kotoba-study-v1";
const emptyState=()=>({literacyCompleted:[3,4],currentLesson:null,vocabHistory:{},examSeen:{},marked:{},tests:{},practice:{},missed:[],session:null,result:null});
let state=emptyState();
try{const saved=JSON.parse(localStorage.getItem(storeKey));if(saved)Object.assign(state,saved)}catch{}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{document.querySelector("#save-warning")?.remove();document.body.insertAdjacentHTML("beforeend",'<p id="save-warning" role="status">Browser storage is unavailable. Progress lasts for this visit.</p>')}}
const num=i=>String(i+1).padStart(2,"0");
const done=i=>Boolean(state.tests[i]?.passed);
const activities={notes:"Grammar notes",words:"Vocabulary list",...names};
function currentLesson(){
 const recent=[state.currentLesson,...[state.session,state.result].filter(s=>s && s.mode!=="review").map(s=>s.level)];
 const known=recent.find(i=>Number.isInteger(i) && i>=0 && i<lessons.length);
 if(known!==undefined)return known;
 const next=lessons.findIndex((_,i)=>!done(i));
 return next<0?lessons.length-1:next;
}
const recorded=(i,key)=>Boolean(state.practice[i]?.[key]?.sessions);
const complete=(i,key)=>recorded(i,key)||Boolean(state.marked[i]?.[key]);
const completedCount=(i,keys)=>keys.filter(k=>complete(i,k)).length;
const passCount=()=>lessons.filter((l,i)=>done(i)).length;
const link=(href,label,cls="btn")=>`<a class="${cls}" href="#${href}">${label}</a>`;
const back=(href,label)=>link(href,label,"back");
const resume=()=>state.session?`<div class="panel between"><span><strong>Session in progress</strong> · ${state.session.mode==="test"?"Lesson test":state.session.mode==="review"?"Mistake review":"Practice"} ${state.session.mode==="review"?"":"· Lesson "+num(state.session.level)} · ${state.session.index+1} of ${state.session.ids.length}</span>${link("session","Resume")}</div>`:"";
function studio(i){
 const records=state.practice[i]||{};
 const completed=completedCount(i,skills);
 const cards=skills.map(skill=>{
  const record=records[skill];
  const session=state.session;
  const active=session?.mode==="practice" && session.level===i && session.skill===skill;
  const finished=complete(i,skill);
  const status=record?.sessions?"✓ Completed":finished?"✓ Marked complete":active?"In progress":"Not started";
  const action=active?(session.checked&&session.index===session.ids.length-1?"View final answer":"Resume practice"):finished?"Practice again":"Start practice";
  const href=active?"session":`practice/${i}/${skill}`;
  return `<a href="#${href}" class="mode ${skill}" data-glyph="${glyphs[skill]}">
   <span class="ico">${icon(skill)}</span><h3>${names[skill]}</h3><p>${taglines[skill]}</p>
   <span class="practice-status${finished?" complete":""}">${status}${record?.sessions?` · Best ${record.best}/8`:""}</span>
   ${skill==="vocab"?`<span class="practice-status">${vocabularyCoverage(i)}</span>`:""}<span class="launch">${action}</span></a>`;
 }).join("");
 return `<div class="sectionhead"><h2>Practice studio</h2><span class="sub">Lesson ${num(i)} · ${completed}/3 complete</span></div><div class="cards">${cards}</div>`;
}
function rows(){
 const selected=currentLesson();
 return `<div class="lessonlist">${lessons.map((lesson,i)=>{
  const test=done(i)?"Test passed":state.session?.mode==="test" && state.session.level===i?"Test in progress":state.tests[i]?"Test attempted":"Test not taken";
  return `<a class="lessonrow ${i===selected?"current":""}" href="#lesson/${i}"><span class="number">${num(i)}</span><div><strong>${lesson.title}</strong><small lang="ja">${lesson.jp}</small></div><span class="sub">${lesson.topics}</span><span class="status">${i===selected?'<b class="current-label">Current lesson</b>':""}${completedCount(i,Object.keys(activities))}/5 activities · ${test}</span></a>`;
 }).join("")}</div>`;
}
function checklist(i){
 const items=Object.entries(activities).map(([key,label])=>{
  const earned=recorded(i,key);
  const checked=complete(i,key);
  return `<label><input type="checkbox" data-activity="${key}" ${checked?"checked":""} ${earned?"disabled":""}><span>${label}<small>${earned?"Completed in practice":checked?"Marked complete":"Mark complete"}</small></span></label>`;
 }).join("");
 return `<section class="panel lesson-checklist"><div class="between"><h2>Lesson checklist</h2><span class="sub">${completedCount(i,Object.keys(activities))}/5 activities complete</span></div><p>Practice sessions check themselves off. Tick any activity you’ve already finished.</p><div class="activity-list">${items}</div><p>${done(i)?"✓ Lesson test passed":state.tests[i]?"Lesson test attempted":"Lesson test not yet passed"} · ${link("test/"+i,state.tests[i]?"Retake test":"Take lesson test","textlink")}</p></section>`;
}
function progress(){return `<div class="pathprogress"><span>${passCount()} of ${lessons.length} tests passed</span><span class="track"><i style="width:${passCount()/lessons.length*100}%"></i></span></div>`}
function desk(){
 const i=currentLesson(),l=lessons[i];
 return `<span class="eyebrow">Genki I &nbsp;/&nbsp; Lessons 01–${num(lessons.length-1)}</span><div class="titleline"><h1>Your study desk</h1><span class="goal">Study goal &nbsp;·&nbsp; <strong>JLPT N4</strong></span></div>
 <section class="hero"><div class="hero-copy"><span class="eyebrow">Current lesson &nbsp;/&nbsp; ${num(i)}</span><h2>${l.title}</h2><p>${l.focus}</p><div class="actions">${link("lesson/"+i,icon("vocab")+" Study lesson","btn light")}${link("test/"+i,"Take lesson test","btn ghost")}</div></div><div class="art" role="img" aria-label="The Great Wave off Kanagawa, a woodblock print by Katsushika Hokusai"></div></section>
 ${state.session?'<div style="margin-top:16px">'+resume()+'</div>':""}${studio(i)}
 <div class="sectionhead"><h2>Your lesson path</h2>${progress()}</div>${rows()}`;
}
function lessonProgress(i){
 const record=state.tests[i];
 const misses=state.missed.filter(id=>bank.get(id)?.level===i).length;
 const session=state.session;
 const active=session && session.mode!=="review" && session.level===i;
 const perSkill=state.practice[i]||{};
 const summary=skills.map(k=>{
  const p=perSkill[k];
  return `<div><b>${names[k]}</b><span>${p?`Best ${p.best}/8 · ${p.sessions} completed`:complete(i,k)?"Marked complete":"No completed practice"}</span></div>`;
 }).join("");
 return `<section class="panel testbox"><div class="between"><h3>Your lesson progress</h3><span class="sub">Saved in this browser</span></div>
 <div class="practice-stats">${summary}</div>
 <p>${record?`<strong>${record.passed?"Passed":"In progress"}</strong> · Best test score ${record.best}/15 · ${record.attempts} attempt(s)`:"Lesson test · No completed attempts"} · ${misses} to review</p>
 ${active?`<p>Unfinished ${session.mode} · Question ${session.index+1} of ${session.ids.length}</p>`:""}
 <div class="actions">${active?link("session","Resume session"):""}${link("test/"+i,record?"Retake test":"Take lesson test")}<button class="btn ghost" id="clear-level">Clear this level</button></div><span id="clear-message" role="status"></span></section>`;
}
function clearLevel(i){
 if(!window.confirm(`Clear Lesson ${num(i)} — ${lessons[i].title}? This erases its saved scores, practice progress, mistakes, and unfinished lesson session in this browser.`))return;
 const keep=id=>bank.get(id)?.level!==i;
 delete state.tests[i];
 delete state.examSeen[i];
 delete state.vocabHistory[i];
 delete state.practice[i];
 delete state.marked[i];
 state.missed=state.missed.filter(keep);
 const session=state.session;
 if(session?.mode==="review"){
  const current=session.ids[session.index];
  const index=session.ids.slice(0,session.index).filter(keep).length;
  session.ids=session.ids.filter(keep);
  session.answers=session.answers.filter(a=>keep(a.id));
  session.index=index;
  if(index>=session.ids.length)state.session=null;
  else if(!keep(current))prepare();
 }else if(session?.level===i)state.session=null;
 const result=state.result;
 if(result?.mode==="review"){
  result.answers=result.answers.filter(a=>keep(a.id));
  result.total=result.answers.filter(a=>a.ok).length;
  if(!result.answers.length)state.result=null;
 }else if(result?.level===i)state.result=null;
 save();render();
 document.querySelector("#clear-message").textContent=`Lesson ${num(i)} progress cleared.`;
}
function vocabularyCoverage(i){
 return `${state.vocabHistory[i]?.length||0}/${lessons[i].vocab.length} words practiced`;
}
function vocabularyList(i,opened=false){
 const words=lessons[i].vocab;
 const seen=new Set(state.vocabHistory[i]);
 const deck=`https://quizlet.com/jp/${publisherDecks[i]}/genki-lesson-${i+1}-vocabulary-flash-cards/`;
 return `<details class="panel" ${opened?"open":""}><summary>Lesson ${num(i)} vocabulary · ${words.length} entries</summary>
 <p class="intro">Genki I, third edition · Dialogue and Grammar vocabulary</p>
 <div class="between"><span>${vocabularyCoverage(i)}</span><a class="textlink" href="${deck}" target="_blank" rel="noopener">Publisher’s flashcards ↗</a></div>
 <div class="vwords">${words.map(q=>`<div><b class="jp" lang="ja">${q.kanji||q.kana}</b><span>${q.kana}${q.kana==="なに"&&q.kanji==="何"?" / なん":""} · ${q.romaji}</span>${q.cue}${seen.has(q.id)?'<small>✓ Practiced</small>':""}</div>`).join("")}</div>
 <div class="actions">${link("practice/"+i+"/vocab","Practice these words")}${link("flashcards","Get the Genki I deck","btn ghost")}</div></details>`;
}
function lessonPage(i){
 const l=lessons[i];
 return `${back("lessons","All lessons")}<div class="eyebrow">Genki I &nbsp;/&nbsp; Lesson ${num(i)}</div><div class="titleline"><h1>${l.title}</h1><span class="sub" lang="ja">${l.jp}</span></div><p class="intro">${l.focus}</p>
 ${checklist(i)}<div class="sectionhead"><h2>Grammar notes</h2></div><div class="notes">${l.notes.map(([name,rule,example,gloss])=>`<article class="panel"><h3>${name}</h3><p>${rule}</p><div class="jp" lang="ja">${example}</div><small>${gloss}</small></article>`).join("")}</div>
 ${studio(i)}${lessonProgress(i)}${vocabularyList(i)}`;
}
function startPage(i,mode,skill){
 const l=lessons[i],isTest=mode==="test";
 return `<div class="study">${back("lesson/"+i,"Back to "+l.title)}<div class="panel"><div class="eyebrow">Lesson ${num(i)} &nbsp;/&nbsp; ${l.title}</div><h1 style="margin:12px 0">${isTest?"Lesson test":names[skill]}</h1>
 <p>${isTest?("Solve five new situations per skill. Supply particle sequences, rewrite sentences without tiles, and infer vocabulary from context. Type in kana, kanji, or romaji. Use the names and wording specified in each question."+ (i?" Each skill includes one question from an earlier lesson.":"")):({particles:"Fill each gap using the context and the particle bank.",sentences:"Tap tiles to make the requested Japanese sentence. Tap a placed tile to take it back.",vocab:"Recall the Japanese word from an English cue. Enter kana, kanji, or romaji."}[skill])}</p>
 <p class="intro">${isTest?"Pass with 12/15 overall and at least 3/5 in every skill. Answers and explanations appear after the final question.":"Eight questions with feedback after each answer. Missed items go into your review list."}</p>
 ${!isTest&&skill==="vocab"?`<p>${vocabularyCoverage(i)}. Each eight-word round prioritizes unpracticed entries. ${link("vocabulary/"+i,"View the lesson vocabulary","textlink")}</p>`:""}
 ${state.tests[i]&&isTest?`<p>Best score <strong>${state.tests[i].best}/15</strong> · ${state.tests[i].attempts} attempt(s) · ${done(i)?"Passed":"In progress"}</p>`:""}
 ${state.session?`<p class="alert">Starting a new session replaces your unfinished one. ${link("session","Resume session","textlink")}</p>`:""}<div class="actions"><button class="btn" id="begin">${isTest?"Start test":"Start practice"}</button></div></div></div>`;
}
function buildIds(mode,i,skill){
 if(mode==="review")return shuffle(state.missed.filter(id=>bank.has(id))).slice(0,15);
 if(mode==="practice"){
  const candidates=shuffle(lessons[i][skill]);
  if(skill==="vocab"){
   const order=new Map((state.vocabHistory[i]||[]).map((id,n)=>[id,n]));
   candidates.sort((a,b)=>(order.get(a.id)??-1)-(order.get(b.id)??-1));
  }
  return candidates.slice(0,8).map(q=>q.id);
 }
 const history=new Map((state.examSeen[i]||[]).map((id,n)=>[id,n]));
 const seen=new Set(Object.values(state.examSeen).flat());
 const fresh=items=>shuffle(items).sort((a,b)=>
  Number(seen.has(a.id))-Number(seen.has(b.id)) || (history.get(a.id)??-1)-(history.get(b.id)??-1));
 return shuffle(skills.flatMap(k=>{
  const current=fresh(examBank[i][k]);
  return i?[...current.slice(0,4),fresh(examBank.slice(0,i).flatMap(l=>l[k]))[0]]:current.slice(0,5);
 })).map(q=>q.id);
}
function begin(mode,i,skill){
 const ids=buildIds(mode,i,skill);if(!ids.length)return;
 if(mode==="test")state.examSeen[i]=[...(state.examSeen[i]||[]).filter(id=>!ids.includes(id)),...ids];
 state.session={mode,level:i,skill,ids,index:0,answers:[],draft:"",picked:[],tiles:[],checked:false};
 prepare();save();location.hash="session";
}
function prepare(){
 const s=state.session,q=bank.get(s.ids[s.index]);
 s.draft="";s.picked=[];s.checked=false;s.tiles=q.tiles?shuffle(q.tiles):[];
}
function solution(q){
 if(q.written){
  const models=[...new Set(q.answers)].join(" / ");
  return q.reading===q.answers[0]?models:`${models} · ${q.reading}`;
 }
 return q.skill==="vocab"?q.kana+(q.kanji?` (${q.kanji})`:""):q.answers.map(a=>a==="∅"?"no particle":a.replaceAll(" ","")).join(" / ");
}
function correct(q,val){
 if(q.written)return q.written.some(tokens=>matchesWritten(tokens,writtenForm(val)));
 return q.answers.some(a=>normal(a)===normal(val));
}
function reviewNote(q,val,ok){return `<div class="feedback ${ok?"":"wrong"}"><strong>${ok?"Correct":"Review this answer"}</strong>${ok?"":`<p>Your answer · ${escapeHtml(val)||"Skipped"}</p>`}<p>Answer · <b>${solution(q)}</b></p><p>${q.why}</p></div>`}
function sessionPage(){
 const s=state.session;if(!s)return `<div class="panel"><h2>No active session</h2>${link("desk","Study desk","textlink")}</div>`;
 const q=bank.get(s.ids[s.index]),checked=s.checked,selected=q.tiles?s.picked.map(n=>s.tiles[n]).join(""):s.draft;
 const button=(a,kind,n,sel=false)=>`<button type="button" class="chip${sel?" selected":""}" data-${kind}="${n}" ${checked?"disabled":""} ${kind==="value"?`aria-pressed="${sel}"`:""}>${a}</button>`;
 let input="";
 if(q.written){
  const label={particles:"Particles in gap order · separate them with spaces",sentences:"Your revised sentence or requested reply",vocab:"Word or form requested"}[q.skill];
  input=`<p class="prompt jp" lang="ja">${q.prompt}</p><label>${label}<input class="field" id="word" autocomplete="off" autocapitalize="none" spellcheck="false" value="${escapeHtml(s.draft)}" ${checked?"disabled":""}></label>`;
 }else if(q.skill==="particles"){
  input=`<p class="prompt jp" lang="ja">${q.prompt}</p><div class="choices">${["は","が","を","に","へ","で","と","も","の","か","から","∅"].map(a=>button(a==="∅"?"No particle":a,"value",a,s.draft===a)).join("")}</div>`;
 }else if(q.skill==="sentences"){
  input=`<div class="tilebox" aria-label="Your sentence">${s.picked.length?s.picked.map((n,j)=>button(s.tiles[n],"remove",j)).join(""):'<span class="muted">Your sentence appears here</span>'}</div><div class="choices" aria-label="Available tiles">${s.tiles.map((a,n)=>s.picked.includes(n)?"":button(a,"add",n)).join("")}</div>`;
 }else{
  input=`<label>Japanese word <span class="muted">· kana, kanji, or romaji</span><input class="field" id="word" autocomplete="off" autocapitalize="none" spellcheck="false" value="${escapeHtml(s.draft)}" ${checked?"disabled":""}></label>`;
 }
 return `<div class="study">${back("desk","Study desk")}<div class="between"><h2>${s.mode==="test"?"Lesson test":s.mode==="review"?"Mistake review":names[q.skill]+" practice"}</h2><span class="sub">Lesson ${num(q.level)}</span></div>
 <section class="panel quiz"><div class="row"><span class="eyebrow">${names[q.skill]}</span><span class="sub">Question ${s.index+1} of ${s.ids.length}</span></div><div class="track"><i style="width:${(s.index+1)/s.ids.length*100}%"></i></div>
 <h2>${q.written?({particles:"Complete the particle sequence",sentences:"Write your answer",vocab:"Read for meaning"}[q.skill]):q.skill==="vocab"?"What’s the Japanese word?":q.skill==="particles"?"Fill in the particle":"Build the sentence"}</h2><p class="${q.skill==="vocab"?"prompt":""}">${q.cue}</p>${input}
 ${checked?reviewNote(q,selected,correct(q,selected)):""}<div class="actions">${checked?`<button class="btn" id="next">${s.index+1===s.ids.length?"See results":"Next question"}</button>`:`<button id="submit" class="btn" ${selected.trim()?"":"disabled"}>${s.mode==="test"?"Submit answer":"Check answer"}</button><button id="skip" class="btn ghost">${s.mode==="test"?"Skip question":"Show answer"}</button>`}</div></section></div>`;
}
function submit(skip=false){
 const s=state.session;if(s.checked)return;
 const q=bank.get(s.ids[s.index]);
 if(skip){s.draft="";s.picked=[]}
 const val=q.tiles?s.picked.map(n=>s.tiles[n]).join(""):s.draft.trim();
 if(!skip&&!val)return;
 s.answers.push({id:q.id,val,ok:!skip&&correct(q,val)});
 if(q.lessonWord){
  const history=state.vocabHistory[q.level]||[];
  state.vocabHistory[q.level]=[...history.filter(id=>id!==q.id),q.id];
 }
 if(s.mode==="test"){advance();return}
 s.checked=true;
 if(s.mode==="practice" && s.answers.length===s.ids.length)recordPractice(s);
 save();render();
}
function updateMisses(s){
 for(const a of s.answers){
  if(a.ok)state.missed=state.missed.filter(id=>id!==a.id);
  else if(!state.missed.includes(a.id))state.missed.push(a.id);
 }
}
function recordPractice(s){
 if(s.recorded)return;
 const record=state.practice[s.level]??={};
 const previous=record[s.skill]||{best:0,sessions:0};
 const total=s.answers.filter(a=>a.ok).length;
 record[s.skill]={best:Math.max(previous.best,total),sessions:previous.sessions+1};
 updateMisses(s);
 s.recorded=true;
}
function advance(){
 const s=state.session;
 if(s.index+1<s.ids.length){s.index++;prepare();save();render();return}
 if(s.mode==="practice")recordPractice(s);
 else updateMisses(s);
 const total=s.answers.filter(a=>a.ok).length;
 const passed=s.mode==="test"&&total>=12&&skills.every(k=>s.answers.filter(a=>bank.get(a.id).skill===k&&a.ok).length>=3);
 if(s.mode==="test"){
  const last=state.tests[s.level]||{best:0,attempts:0,passed:false};
  state.tests[s.level]={best:Math.max(last.best,total),passed:passed||last.passed,attempts:last.attempts+1};
 }
 state.result={mode:s.mode,level:s.level,skill:s.skill,answers:s.answers,total,passed};state.session=null;save();location.hash="result";
}
function results(){
 const r=state.result;if(!r)return review();
 const missed=r.answers.filter(a=>!a.ok);
 const headline=r.mode==="test"?(r.passed?"Lesson passed":"Keep practicing"):"Session complete";
 return `<div class="study">${back("desk","Study desk")}<div class="panel"><div class="eyebrow">${r.mode==="test"?"Lesson "+num(r.level)+" test":r.mode==="review"?"Mistake review":"Lesson "+num(r.level)+" practice"}</div><h1 style="margin:10px 0">${headline}</h1><p><b>${r.total} of ${r.answers.length}</b> correct${r.mode==="test"?" · Pass at 12/15 with at least 3/5 per skill.":"."}</p>
 <div class="scoregrid">${skills.map(k=>{const rows=r.answers.filter(a=>bank.get(a.id).skill===k);return rows.length?`<div>${names[k]}<strong>${rows.filter(a=>a.ok).length}/${rows.length}</strong></div>`:""}).join("")}</div>
 ${missed.length?`<h3>Missed questions</h3>${missed.map(a=>{const q=bank.get(a.id);return `<article class="reviewitem"><p>${q.cue}</p>${q.prompt?`<p class="jp">${q.prompt}</p>`:""}${reviewNote(q,a.val,false)}</article>`}).join("")}`:"<p>You answered every question correctly.</p>"}
 <div class="actions">${state.missed.length?link("review","Review mistakes"):""}${r.mode==="test"&&r.passed&&r.level<lessons.length-1?link("lesson/"+(r.level+1),"Next lesson"):link("lessons","Browse lessons","btn ghost")}${r.mode!=="review"?link("vocabulary/"+r.level,"Lesson vocabulary","btn ghost"):""}${r.mode==="test"?link("test/"+r.level,"Retake test","btn ghost"):""}</div></div></div>`;
}
function review(){
 return `<div class="eyebrow">Study record</div><div class="titleline"><h1>Your review</h1></div>${resume()}<div class="sectionhead"><h2>Mistake review</h2></div><div class="panel"><h3>${state.missed.length?state.missed.length+" question"+(state.missed.length===1?"":"s")+" to revisit":"No missed questions yet"}</h3><p class="intro">${state.missed.length?"Try your missed questions again. A correct answer in a completed session clears that item.":"Finish a practice session or lesson test. Questions you miss will appear here."}</p>${state.missed.length?(state.session?'<p class="alert">Starting review replaces your unfinished session.</p>':'')+'<button class="btn" id="review-start">Practice mistakes</button>':link("desk","Go to study desk","btn ghost")}</div><div class="sectionhead"><h2>Test record</h2>${progress()}</div><div class="lessonlist">${lessons.map((l,i)=>`<a class="lessonrow" href="#test/${i}"><span class="number">${num(i)}</span><strong>${l.title}</strong><span class="sub">${state.tests[i]?state.tests[i].attempts+" attempt(s)":"No attempts"}</span><span class="status">${state.tests[i]?(done(i)?"Passed":"Best")+" · "+state.tests[i].best+"/15":"Take test"}</span></a>`).join("")}</div>`;
}
function literacyPath(){
 const next=literacyLessons.find(lesson=>!state.literacyCompleted.includes(lesson.number));
 const completed=literacyLessons.filter(lesson=>state.literacyCompleted.includes(lesson.number)).length;
 return `<div class="eyebrow">Genki I · Reading and writing</div><h1>Kanji practice</h1>
 <p class="intro">${completed} of ${literacyLessons.length} lessons complete</p>
 <div class="actions">${next?link("literacy/"+next.number,"Continue with Lesson "+next.number):""}${link("literacy/wanikani","WaniKani levels 1–27","btn ghost")}</div>
 <div class="lessonlist">${literacyLessons.map(lesson=>`<a class="lessonrow" href="#literacy/${lesson.number}"><span class="number">${num(lesson.number-1)}</span><strong>${lesson.title}</strong><span class="sub">${lesson.words.split("\n").length} kanji</span><span class="status">${state.literacyCompleted.includes(lesson.number)?"✓ Completed":"Practice"}</span></a>`).join("")}</div>`;
}
function literacyPage(lesson,writing){
 const route="literacy/"+lesson.number;
 const writingToggle=link(route+"/write","Writing",writing?"btn":"btn ghost");
 const readingToggle=link(route,"Reading",writing?"btn ghost":"btn");
 const cards=lesson.words.split("\n").map(row=>{
  const [kanji,word,kana,cue]=row.split("|");
  const highlighted=word.replace(kanji,`<strong>${kanji}</strong>`);
  return `<details class="panel literacy-card">
   <summary><span class="jp" lang="ja">${writing?kana:highlighted}</span>${writing?`<small>${cue}</small>`:""}</summary>
   <p class="jp" lang="ja">${writing?highlighted:kana}</p>
   ${writing?"":`<small>${cue}</small>`}
  </details>`;
 }).join("");
 return `${back("literacy","All kanji lessons")}<div class="eyebrow">Genki I · Reading and writing · Lesson ${lesson.number}</div>
 <h1>${lesson.title}</h1><div class="actions" aria-label="Practice mode">${readingToggle}${writingToggle}</div>
 ${writing?"":`<section class="panel"><h2>Read the passage</h2>
 <p class="jp" lang="ja">${lesson.passage}</p><details><summary>Show reading and translation</summary><p lang="ja">${lesson.reading}</p><p>${lesson.meaning}</p></details></section>`}
 <div class="sectionhead"><h2>${writing?"Write the kanji":"Read the kanji"}</h2></div>
 ${writing?kanjiWriting.markup(lesson):""}
 <p class="intro">${writing?"Open a word to check its kanji and practice it on paper.":"Read each word aloud, then open the card to check its reading and meaning."}</p>
 <div class="notes">${cards}</div>
 <section class="panel"><label><input type="checkbox" id="literacy-complete" ${state.literacyCompleted.includes(lesson.number)?"checked":""}> Mark Lesson ${lesson.number} reading and writing complete</label></section>`;
}
let closeFlashcardReview;
let closeKanjiWriting;
function showFlashcards(){
 const filename="genki-1-vocabulary.apkg";
 const url="https://raw.githubusercontent.com/SuryaElavazhagan/nihongojikan/main/n4/"+filename;
 main.innerHTML=`<div class="study flashcards"><div class="titleline"><h1>Genki I flashcards</h1></div>
 <section class="panel" id="flashcard-review">
 <form>
  <p class="intro">Choose one or more lessons and a mode. Reveal the answer, then rate your recall.</p>
  <fieldset class="flashcard-lessons"><legend>Lessons</legend>
   <div class="flashcard-lesson-grid">${["Before Lesson 1",...Array.from({length:12},(_,i)=>`Lesson ${i+1}`)].map((label,i)=>
    `<label><input type="checkbox" name="lesson" value="${i}"> ${label}</label>`).join("")}</div>
   <div class="actions"><button type="button" class="btn ghost" data-lessons="all">Select all</button>
    <button type="button" class="btn ghost" data-lessons="none">Clear</button></div>
  </fieldset>
  <div class="flashcard-options">
   <div><label for="flashcard-direction">Mode</label> <select class="picker" id="flashcard-direction" name="direction">
    <option value="read">Japanese → English</option><option value="recall">English → Japanese</option>
    <option value="listen">Japanese → Japanese (listen and write)</option><option value="mixed">All three modes mixed</option>
   </select></div>
  </div>
  <div class="actions"><button type="submit" class="btn">Start review</button>
   <button type="button" class="btn ghost" data-vocab-list>View vocabulary list</button></div>
 </form>
 <p class="sub" role="status" data-deck-status></p>
 <div data-flashcard></div>
 <div data-deck-vocabulary></div>
 <p class="alert" role="status" data-progress-status></p>
 </section>
 <details class="panel" id="flashcard-export"><summary>Download or open in Anki or AlgoApp</summary>
 <div class="actions"><a class="btn ghost" href="${url}" download="${filename}">Download .apkg</a></div>
 <p class="sub" role="status"></p><p>In AlgoApp, choose <strong>Import Decks → APKG</strong> and select the downloaded file.</p>
 </details></div>`;
 closeFlashcardReview=flashcardReview.mount(main.querySelector("#flashcard-review"));
 const exportPanel=main.querySelector("#flashcard-export");
 let preparing=false;
 exportPanel.ontoggle=async()=>{
  if(!exportPanel.open || preparing || exportPanel.querySelector("button"))return;
  if(!navigator.share || !navigator.canShare || typeof File==="undefined")return;
  preparing=true;
  const actions=exportPanel.querySelector(".actions");
  const status=exportPanel.querySelector('[role="status"]');
  const options={type:"application/octet-stream"};
  try{
   if(!navigator.canShare({files:[new File([" "],filename,options)]}))return;
   // Prepare the file before the tap so the share sheet has a fresh user gesture.
   const response=await fetch(url);
   if(!response.ok)return;
   const file=new File([await response.blob()],filename,options);
   if(!navigator.canShare({files:[file]}))return;
   const share=document.createElement("button");
   share.className="btn ghost";
   share.textContent="Open in another app";
   share.onclick=async()=>{
    status.textContent="";
    share.disabled=true;
    try{await navigator.share({files:[file]})}
    catch(error){if(error.name!=="AbortError")status.textContent="Download the deck and import the file in your flashcard app."}
    finally{share.disabled=false}
   };
   actions.prepend(share);
  }catch{status.textContent="Use the download link to save the deck for import."}
  finally{preparing=false;}
 };
}

function render(){
 closeFlashcardReview?.();
 closeFlashcardReview=undefined;
 closeKanjiWriting?.();
 closeKanjiWriting=undefined;
 const [page,level,skill,resultId]=location.hash.slice(1).split("/");
 const i=Number(level);
 const valid=Number.isInteger(i)&&/^\d+$/.test(level)&&i>=0&&i<lessons.length;
 document.querySelectorAll("header nav a").forEach(a=>{const active=a.hash==="#"+(["flashcards","literacy","weekend"].includes(page)?page:["review","result"].includes(page)?"review":["lesson","lessons","test","practice","vocabulary"].includes(page)?"lessons":"desk");a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 document.querySelector("#count").textContent=state.missed.length||"";
 if(page==="lessons")main.innerHTML=`<div class="eyebrow">Genki I &nbsp;/&nbsp; N5 foundation</div><div class="titleline"><h1>Your lesson path</h1>${progress()}</div><p class="intro">Study in order or open any lesson to practice a particular skill.</p>${rows()}`;
 else if(page==="vocabulary"&&valid)main.innerHTML=`${back("lesson/"+i,"Back to "+lessons[i].title)}<h1>Vocabulary review</h1>${vocabularyList(i,true)}`;
 else if(page==="lesson"&&valid){main.innerHTML=lessonPage(i);document.querySelector("#clear-level").onclick=()=>clearLevel(i);
  main.querySelectorAll("[data-activity]").forEach(input=>input.onchange=()=>{
   const key=input.dataset.activity;
   (state.marked[i]??={})[key]=input.checked;
   save();render();main.querySelector(`[data-activity="${key}"]`).focus();
  });
 }
 else if((page==="test"||page==="practice"&&skills.includes(skill))&&valid){main.innerHTML=startPage(i,page,skill);document.querySelector("#begin").onclick=()=>begin(page,i,skill)}
 else if(page==="review"){main.innerHTML=review();const b=document.querySelector("#review-start");if(b)b.onclick=()=>begin("review",0,null)}
 else if(page==="literacy"&&level==="wanikani"){
  main.innerHTML=`${back("literacy","All kanji lessons")}${kanjiWriting.markup()}
   <section class="panel"><h2>Practice on WaniKani</h2>
   <p class="intro">Use a browser userscript manager to add the writing grid to WaniKani kanji pages. The original mnemonics stay beside the grid.</p>
   <a class="btn ghost" href="wanikani-writing.user.js">Install WaniKani writing userscript</a></section>`;
  closeKanjiWriting=kanjiWriting.mount(main.querySelector("#writing-studio"));
 }
 else if(page==="literacy"){
  const lesson=literacyLessons.find(item=>item.number===i);
  main.innerHTML=lesson?literacyPage(lesson,skill==="write"):literacyPath();
  if(lesson){
   if(skill==="write")closeKanjiWriting=kanjiWriting.mount(main.querySelector("#writing-studio"));
   const status=main.querySelector("#literacy-complete");
   status.onchange=()=>{
    const completed=state.literacyCompleted.filter(number=>number!==lesson.number);
    if(status.checked)completed.push(lesson.number);
    state.literacyCompleted=completed;
    save();
   };
  }
 }
 else if(page==="weekend")renderWeekend(level,skill,resultId);
 else if(page==="flashcards")showFlashcards();
 else if(page==="result")main.innerHTML=results();
 else if(page==="session"){main.innerHTML=sessionPage();bindSession()}
 else main.innerHTML=desk();
}
function bindSession(){
 const s=state.session;if(!s)return;
 main.querySelectorAll("[data-value],[data-add],[data-remove]").forEach(b=>b.onclick=()=>{
  if(s.checked)return;
  if(b.dataset.value!==undefined)s.draft=b.dataset.value;
  else if(b.dataset.add!==undefined)s.picked.push(Number(b.dataset.add));
  else s.picked.splice(Number(b.dataset.remove),1);
  save();render();
 });
 const field=document.querySelector("#word");
 if(field){
  field.oninput=()=>{s.draft=field.value;document.querySelector("#submit").disabled=!s.draft.trim();save()};
  field.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing&&e.keyCode!==229&&field.value.trim())submit()};
 }
 const button=(id,fn)=>{const b=document.getElementById(id);if(b)b.onclick=fn};
 button("submit",()=>submit());button("skip",()=>submit(true));button("next",advance);
}
// Recover the last practice result from saves made before per-skill tracking.
const prior=state.result;
if(prior?.mode==="practice" && !state.practice[prior.level]?.[prior.skill]){
 const record=state.practice[prior.level]??={};
 record[prior.skill]={best:prior.total,sessions:1};
 save();
}
const pending=state.session;
if(pending?.mode==="practice" && pending.checked && pending.answers.length===pending.ids.length && !pending.recorded){
 recordPractice(pending);
 save();
}
window.addEventListener("storage",event=>{
 if(event.key!==storeKey||!event.newValue)return;
 try{const saved=JSON.parse(event.newValue);state={...emptyState(),...saved};render()}catch{}
});
function openPage(){
 const [page,level,skill]=location.hash.slice(1).split("/");
 let selected;
 if(page==="lesson" || page==="vocabulary" || page==="test" || (page==="practice" && skills.includes(skill))){
  if(/^\d+$/.test(level))selected=Number(level);
 }else if(page==="session" && state.session?.mode!=="review")selected=state.session?.level;
 if(Number.isInteger(selected) && selected>=0 && selected<lessons.length && selected!==state.currentLesson){
  state.currentLesson=selected;
  save();
 }
 render();
}
window.addEventListener("hashchange",()=>{openPage();window.scrollTo(0,0);main.focus({preventScroll:true})});
openPage();
