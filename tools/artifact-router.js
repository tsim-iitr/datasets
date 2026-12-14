/*
 * Used only by the single-page artifact build (tools/build_artifact.py).
 * All pages sit in one file as hidden blocks; this shows one at a time and
 * turns links such as "data.html?category=X" into in-page navigation.
 */
(function () {
  "use strict";
  var T = window.TEG;
  var FILES = {
    "index.html": "home", "data.html": "datasets", "dataset.html": "dataset", "access.html": "access",
    "resources.html": "resources", "about.html": "about", "help.html": "help",
    "terms.html": "terms", "privacy.html": "privacy"
  };
  var current = null;

  function show(name, q, anchor) {
    q = q || new URLSearchParams("");
    var target = name;
    if (name === "dataset") {
      window.TEG_PARAMS = new URLSearchParams({ id: q.get("id") || "" });
      T.detail();
      target = "dataset-" + (q.get("id") || "");
    }
    if (name === "datasets" && q.toString()) {
      document.getElementById("f-search").value = q.get("q") || "";
      [["f-category", "category"], ["f-format", "format"], ["f-access", "access"]].forEach(function (f) {
        var select = document.getElementById(f[0]);
        var wanted = q.get(f[1]) || "";
        var exists = Array.prototype.some.call(select.options, function (o) { return o.value === wanted; });
        select.value = exists ? wanted : "";
      });
      document.getElementById("f-category").dispatchEvent(new Event("change"));
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-view]"), function (el) {
      el.hidden = el.getAttribute("data-view") !== name;
    });
    Array.prototype.forEach.call(document.querySelectorAll("#site-header nav a"), function (a) {
      var linked = FILES[a.getAttribute("href")];
      var on = linked === name || (name === "dataset" && linked === "datasets");
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    current = target;
    if (location.hash.slice(1) !== target) location.hash = target;
    var el = anchor && document.getElementById(anchor);
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
  }

  function fromHash() {
    var h = location.hash.slice(1);
    if (h && h === current) return;
    if (h.indexOf("dataset-") === 0) return show("dataset", new URLSearchParams({ id: h.slice(8) }));
    var known = Object.keys(FILES).some(function (f) { return FILES[f] === h && h !== "dataset"; });
    show(known ? h : "home");
  }

  document.addEventListener("click", function (event) {
    var a = event.target.closest ? event.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href");
    if (href.charAt(0) === "#") {
      var el = href.length > 1 && document.getElementById(href.slice(1));
      event.preventDefault();
      if (el) el.scrollIntoView();
      return;
    }
    var m = /^([a-z]+\.html)(\?[^#]*)?(#.*)?$/.exec(href);
    if (!m || !FILES[m[1]]) return;
    event.preventDefault();
    show(FILES[m[1]], new URLSearchParams(m[2] || ""), m[3] && m[3].slice(1));
  });

  var search = document.querySelector(".hero-search");
  if (search) {
    search.addEventListener("submit", function (event) {
      event.preventDefault();
      show("datasets", new URLSearchParams({ q: search.querySelector("input").value }));
    });
  }

  T.chrome("home");
  T.home();
  T.catalogue();
  T.access();
  T.resources();
  fromHash();
  window.addEventListener("hashchange", fromHash);
})();
