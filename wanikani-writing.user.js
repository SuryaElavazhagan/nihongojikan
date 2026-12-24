// ==UserScript==
// @name         Kotoba Writing for WaniKani
// @namespace    https://github.com/SuryaElavazhagan/nihongojikan
// @version      1.0.0
// @description  Practice handwriting alongside the mnemonics on WaniKani kanji pages.
// @match        https://www.wanikani.com/kanji/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==

(() => {
"use strict";

const kanjiStrokes = (() => {
 const svgNamespace = "http://www.w3.org/2000/svg";
 const kanjiVG = "https://raw.githubusercontent.com/KanjiVG/kanjivg/9b39713b8901dbd8ac7fc69d27935168e3e44553/kanji/";
 const diagrams = new Map();

 const markup = () => `<svg class="writing-pad" viewBox="0 0 109 109" role="img" aria-label="Kanji writing grid">
      <path class="writing-grid" d="M0 54.5H109M54.5 0V109"/>
      <g data-guides></g><g data-accepted></g><circle data-start r="2.4" visibility="hidden"/>
      <path data-ink/>
     </svg>`;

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

 function mount(panel, onComplete){
  const pad = panel.querySelector(".writing-pad");
  const guides = pad.querySelector("[data-guides]");
  const accepted = pad.querySelector("[data-accepted]");
  const startDot = pad.querySelector("[data-start]");
  const ink = pad.querySelector("[data-ink]");
  const help = panel.querySelector("[data-writing-help]");
  const status = panel.querySelector("[data-writing-status]");
  let paths = [];
  let tracing = true;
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
   help.textContent = tracing ? "Start at the dot and trace the highlighted stroke." :
    "Write the selected kanji in stroke order. Each correct stroke stays on the grid.";
   if(paths.length)status.textContent = `0 of ${paths.length} strokes.`;
  }

  async function load(kanji){
   const requestId = ++loadId;
   paths = [];
   guides.replaceChildren();
   restart();
   status.textContent = "";
   if(!kanji)return;
   status.textContent = "Loading stroke guide…";
   try{
    const data = await strokePaths(kanji);
    if(requestId !== loadId)return;
    paths = data.map(d => {
     const path = document.createElementNS(svgNamespace, "path");
     path.setAttribute("d", d);
     return path;
    });
    guides.replaceChildren(...paths);
    restart();
   }catch{
    if(requestId === loadId)status.textContent = "Couldn’t load the stroke guide. Try again.";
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
    if(stroke === paths.length)onComplete?.();
    updateGuide();
   }else{
    status.textContent = `Try stroke ${stroke + 1} again. Check its shape, order, and direction.`;
   }
   clearInk();
  };
  pad.onpointercancel = pad.onlostpointercapture = event => {
   if(event.pointerId === pointer)clearInk();
  };

  return {
   load,
   restart,
   hasGuide: () => paths.length > 0,
   setTracing(value){
    tracing = value;
    restart();
   },
   cancel(){
    loadId++;
    clearInk();
   }
  };
 }

 return {markup, mount};
})();

const styles = `
.kotoba-wk-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(250px,320px);gap:24px;align-items:start}
.kotoba-wk-panel{background:#fffef8;color:#192f3f;border:1px solid #d8d9cf;border-radius:12px;padding:16px;margin-bottom:16px}
.kotoba-wk-panel h2{color:inherit;font-size:1.4rem;margin:0 0 10px}
.kotoba-wk-panel p{color:inherit;font-size:.9rem;margin:8px 0}
.kotoba-wk-panel label{display:inline;margin-right:4px}
.kotoba-wk-panel select,.kotoba-wk-panel button{font:inherit;color:#192f3f;background:#fffdf7;border:1px solid #a5aaa0;border-radius:6px;padding:6px 10px}
.kotoba-wk-panel button:focus-visible,.kotoba-wk-panel select:focus-visible,.kotoba-wk-panel a:focus-visible{outline:2px solid #a74736;outline-offset:2px}
.kotoba-wk-panel a{color:#345e74;font-size:.85rem;text-decoration:underline}
.kotoba-wk-panel .writing-pad{width:100%;display:block;aspect-ratio:1;background:#fffdf7;border:1px solid #a5aaa0;border-radius:8px;touch-action:none;user-select:none;cursor:crosshair}
.kotoba-wk-panel .writing-pad path{fill:none;stroke-width:3.3;stroke-linecap:round;stroke-linejoin:round}
.kotoba-wk-panel .writing-grid{stroke:#d8d9cf;stroke-width:.4;stroke-dasharray:2 2}
.kotoba-wk-panel [data-guides]{stroke:#dfded3}
.kotoba-wk-panel .writing-next-stroke{stroke:#81977e}
.kotoba-wk-panel .writing-hidden-guide{visibility:hidden}
.kotoba-wk-panel [data-start]{fill:#a74736}
.kotoba-wk-panel [data-accepted],.kotoba-wk-panel [data-ink]{stroke:#192f3f}
.kotoba-wk-panel footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
@media(max-width:800px){
 .kotoba-wk-layout{grid-template-columns:minmax(0,1fr);gap:0}
 .kotoba-wk-panel{grid-row:1;max-width:400px}
}
`;

let teardown;

function showWritingPractice(){
 if(!/^\/kanji\//.test(location.pathname) || document.querySelector(".kotoba-wk-layout"))return;
 const kanji = decodeURIComponent(location.pathname.split("/")[2] || "");
 if(!/^\p{Script=Han}$/u.test(kanji))return;

 // Work with the two original sections in the current document.
 const meaning = document.querySelector('[data-page-anchor="meaning"]');
 const reading = document.querySelector('[data-page-anchor="reading"]');
 if(!meaning || !reading || meaning.nextElementSibling !== reading)return;
 const wrapper = document.createElement("div");
 wrapper.className = "kotoba-wk-layout";
 const original = document.createElement("div");
 const panel = document.createElement("section");
 panel.className = "kotoba-wk-panel";
 panel.setAttribute("aria-labelledby", "kotoba-wk-title");
 panel.innerHTML = `
  <h2 id="kotoba-wk-title">Kotoba handwriting</h2>
  <label for="kotoba-wk-mode">Guide</label>
  <select id="kotoba-wk-mode"><option value="trace">Trace</option><option value="blank">Blank grid</option></select>
  <p data-writing-help></p>
  ${kanjiStrokes.markup()}
  <p role="status" data-writing-status></p>
  <footer><button type="button">Start over</button>
   <a href="https://kanjivg.tagaini.net/" target="_blank" rel="noopener">Stroke data by KanjiVG (CC BY-SA 3.0)</a></footer>`;
 const style = document.createElement("style");
 style.textContent = styles;
 document.head.append(style);
 meaning.before(wrapper);
 wrapper.append(original, panel);
 original.append(meaning, reading);

 const grid = kanjiStrokes.mount(panel);
 const mode = panel.querySelector("select");
 const reset = panel.querySelector("button");
 mode.onchange = () => grid.setTracing(mode.value === "trace");
 reset.onclick = () => grid.hasGuide() ? grid.restart() : grid.load(kanji);
 grid.load(kanji);

 teardown = () => {
  grid.cancel();
  if(wrapper.isConnected)wrapper.replaceWith(meaning, reading);
  style.remove();
  teardown = undefined;
 };
}

document.addEventListener("turbo:before-cache", () => teardown?.());
document.addEventListener("turbo:before-render", () => teardown?.());
document.addEventListener("turbo:load", showWritingPractice);
showWritingPractice();
})();
