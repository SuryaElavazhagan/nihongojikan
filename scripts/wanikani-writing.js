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
