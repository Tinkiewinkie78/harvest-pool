/* Fills company details from legal-config.js into the privacy policy and PAIA manual. */
(function () {
  var L = window.HP_LEGAL || {};
  document.querySelectorAll("[data-k]").forEach(function (el) {
    var v = L[el.getAttribute("data-k")];
    if (v) { el.textContent = v; if (/^\[/.test(v)) el.classList.add("fill"); }
    if (el.tagName === "A" && v && v.indexOf("@") > 0 && !/^\[/.test(v)) el.href = "mailto:" + v;
  });
})();
