window.MathJax = {
  tex: { inlineMath: [["\\(", "\\)"]], displayMath: [["\\[", "\\]"]], processEscapes: true, processEnvironments: true },
  options: { ignoreHtmlClass: ".*|", processHtmlClass: "arithmatex" }
};
// Equations change the page height when they render. If the page was opened at an anchor (for example a calculator
// "How this is calculated" link) and the reader has not scrolled yet, go back to the anchor afterward.
var userScrolled = false;
["wheel", "touchmove", "keydown", "mousedown"].forEach(function (ev) { window.addEventListener(ev, function () { userScrolled = true; }, { passive: true }); });
function backToAnchor() {
  if (userScrolled || !location.hash) return;
  var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (el) el.scrollIntoView();
}
document$.subscribe(() => {
  if (window.MathJax && MathJax.typesetPromise) {
    MathJax.startup.output.clearCache(); MathJax.typesetClear(); MathJax.texReset();
    MathJax.typesetPromise().then(backToAnchor);
  }
});
window.addEventListener("load", function () { setTimeout(backToAnchor, 0); });
