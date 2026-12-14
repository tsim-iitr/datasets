/* Renders every page from window.SITE, window.DATASETS and window.RESOURCES (data/datasets.js). */
(function () {
  "use strict";
  var SITE = window.SITE || {};
  var DATA = window.DATASETS || [];
  var RESOURCES = window.RESOURCES || [];

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(id) { return document.getElementById(id); }
  /* Page parameters. The single-page artifact build sets window.TEG_PARAMS instead of using the address. */
  function query() { return window.TEG_PARAMS || new URLSearchParams(location.search); }
  function mailAddress(a) { return encodeURIComponent(a || "").replace(/%40/g, "@"); }
  function unique(key) {
    var seen = {};
    DATA.forEach(function (d) { if (d[key]) seen[d[key]] = (seen[d[key]] || 0) + 1; });
    return seen;
  }

  function badges(d) {
    var cls = d.access === "Open" ? "open" : "request";
    return '<div class="badges">' +
      '<span class="badge ' + cls + '">' + esc(d.access) + "</span>" +
      (d.format ? '<span class="badge">' + esc(d.format) + "</span>" : "") +
      (d.category ? '<span class="badge plain">' + esc(d.category) + "</span>" : "") +
      "</div>";
  }
  function card(d) {
    var where = [d.location, d.period].filter(Boolean).join(" · ");
    return '<li><a class="card" href="dataset.html?id=' + encodeURIComponent(d.id) + '">' +
      "<h3>" + esc(d.title) + "</h3><p>" + esc(d.summary) + "</p>" +
      (where ? '<div class="where">' + esc(where) + "</div>" : "") + badges(d) + "</a></li>";
  }

  /* Email templates. Plain text, so they can be shown and copied as well as used in a mailto link. */
  function requestText(d) {
    var title = d ? d.title : "[dataset name]";
    return {
      subject: "Data access request: " + title,
      body: [
        "Dataset: " + title + (d ? " (" + d.id + ")" : ""),
        "",
        "Name: ",
        "Institution / organisation: ",
        "Position (student, faculty, industry, other): ",
        "Supervisor (if student): ",
        "Intended use of the data: ",
        "",
        "I have read the terms of use and access conditions on the catalogue website and agree to them."
      ].join("\n")
    };
  }
  function contributeText() {
    return {
      subject: "Data contribution: [dataset name]",
      body: [
        "Name: ",
        "Institution / organisation: ",
        "",
        "What the dataset contains: ",
        "Location and period covered: ",
        "Format and approximate size: ",
        "How it was collected: ",
        "Restrictions on sharing (if any): "
      ].join("\n")
    };
  }
  function emailBlock(t, label) {
    var href = "mailto:" + mailAddress(SITE.contactEmail) +
      "?subject=" + encodeURIComponent(t.subject) + "&body=" + encodeURIComponent(t.body);
    return '<div class="email-block"><div class="btn-row">' +
      '<a class="btn" href="' + esc(href) + '">' + esc(label) + "</a>" +
      '<button class="btn secondary copy-btn" type="button">Copy email text</button>' +
      "</div>" +
      '<p class="small">If the button does not open your mail program, send the text below to ' +
      "<strong>" + esc(SITE.contactEmail) + "</strong>.</p>" +
      '<pre class="template">Subject: ' + esc(t.subject) + "\n\n" + esc(t.body) + "</pre></div>";
  }
  /* One listener for every "Copy email text" button, including ones added later. */
  function wireCopy() {
    document.addEventListener("click", function (event) {
      var button = event.target.closest ? event.target.closest(".copy-btn") : null;
      if (!button) return;
      var text = button.closest(".email-block").querySelector("pre").textContent;
      var fail = function () { button.textContent = "Select and copy the text below"; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { button.textContent = "Copied"; }, fail);
      } else { fail(); }
    });
  }

  /* Shared header, notice and footer; also fills any element marked data-site="key" from SITE. */
  function chrome(page) {
    var links = [["index.html", "Home", "home"], ["data.html", "Datasets", "catalogue"],
      ["access.html", "Request access", "access"], ["resources.html", "Resources", "resources"],
      ["about.html", "About", "about"], ["help.html", "Help", "help"]];
    $("site-header").innerHTML =
      '<div class="wrap"><a class="brand" href="index.html">' +
      (SITE.logo ? '<img src="' + esc(SITE.logo) + '" alt="' + esc(SITE.logoAlt) + '" width="48" height="48">' : "") +
      "<span>" + esc(SITE.shortName) + "<small>" + esc(SITE.organisation) + "</small></span></a><nav aria-label=\"Main\">" +
      links.map(function (l) {
        var current = page === l[2] || (page === "dataset" && l[2] === "catalogue");
        return '<a href="' + l[0] + '"' + (current ? ' aria-current="page"' : "") + ">" + l[1] + "</a>";
      }).join("") + "</nav></div>";
    if (SITE.showSampleNotice) {
      $("site-header").insertAdjacentHTML("afterend",
        '<div class="notice"><div class="wrap">This site is being set up. Datasets, resources and text in [square brackets] are placeholders, not real content.</div></div>');
    }
    $("site-footer").innerHTML =
      '<div class="wrap footer-grid"><div><strong>' + esc(SITE.name) + "</strong><br>" + esc(SITE.organisation) +
      (SITE.contactAddress ? "<br>" + esc(SITE.contactAddress) : "") +
      (SITE.labUrl ? '<a href="' + esc(SITE.labUrl) + '" style="margin-top:6px">Lab website</a>' : "") + "</div>" +
      '<div><a href="data.html">Datasets</a><a href="access.html">Request access</a><a href="resources.html">Resources</a></div>' +
      '<div><a href="about.html">About</a><a href="help.html">Help and contact</a><a href="terms.html">Terms of use</a><a href="privacy.html">Privacy</a></div>' +
      '<div>Contact<br><a href="mailto:' + esc(mailAddress(SITE.contactEmail)) + '">' + esc(SITE.contactEmail) + "</a></div></div>";

    Array.prototype.forEach.call(document.querySelectorAll("[data-site]"), function (el) {
      var value = SITE[el.getAttribute("data-site")] || "";
      el.textContent = value;
      if (el.tagName === "A" && el.hasAttribute("data-mailto")) el.href = "mailto:" + mailAddress(value);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-site-href]"), function (el) {
      el.href = SITE[el.getAttribute("data-site-href")] || "#";
    });
    if (SITE.logo) {
      var icon = document.createElement("link");
      icon.rel = "icon"; icon.href = SITE.logo;
      document.head.appendChild(icon);
    }
    document.title = page === "home" ? SITE.name : document.title + " | " + SITE.shortName;
  }

  /* Home page */
  function home() {
    var categories = unique("category");
    var open = DATA.filter(function (d) { return d.access === "Open"; }).length;
    $("stats").innerHTML = [[DATA.length, "datasets"], [Object.keys(categories).length, "categories"],
      [open, "open"], [DATA.length - open, "on request"]].map(function (s) {
      return "<div><strong>" + s[0] + "</strong><span>" + s[1] + "</span></div>";
    }).join("");
    $("categories").innerHTML = Object.keys(categories).sort().map(function (c) {
      return '<li><a class="tile" href="data.html?category=' + encodeURIComponent(c) + '"><strong>' + esc(c) +
        "</strong><span>" + categories[c] + (categories[c] === 1 ? " dataset" : " datasets") + "</span></a></li>";
    }).join("");
    var latest = DATA.slice().sort(function (a, b) { return String(b.updated).localeCompare(String(a.updated)); }).slice(0, 3);
    $("latest").innerHTML = latest.map(card).join("");
  }

  /* Catalogue page. Accepts ?q=, ?category=, ?format=, ?access= in the address. */
  function catalogue() {
    var params = query();
    var filters = [["f-category", "category"], ["f-format", "format"], ["f-access", "access"]];
    filters.forEach(function (f) {
      var values = Object.keys(unique(f[1])).sort();
      $(f[0]).innerHTML = '<option value="">All</option>' + values.map(function (v) {
        return '<option value="' + esc(v) + '">' + esc(v) + "</option>";
      }).join("");
      if (values.indexOf(params.get(f[1])) !== -1) $(f[0]).value = params.get(f[1]);
      $(f[0]).addEventListener("change", render);
    });
    $("f-search").value = params.get("q") || "";
    $("f-search").addEventListener("input", render);
    $("f-reset").addEventListener("click", function () {
      $("f-search").value = "";
      filters.forEach(function (f) { $(f[0]).value = ""; });
      render();
    });

    function render() {
      var words = $("f-search").value.toLowerCase().split(/\s+/).filter(Boolean);
      var shown = DATA.filter(function (d) {
        var ok = filters.every(function (f) { var v = $(f[0]).value; return !v || d[f[1]] === v; });
        if (!ok) return false;
        var text = [d.title, d.summary, d.description, d.category, d.format, d.location, d.provider,
          (d.tags || []).join(" "), (d.fields || []).join(" ")].join(" ").toLowerCase();
        return words.every(function (w) { return text.indexOf(w) !== -1; });
      });
      $("count").textContent = shown.length + " of " + DATA.length + " datasets";
      $("cards").innerHTML = shown.map(card).join("");
      $("empty").hidden = shown.length > 0;
    }
    render();
  }

  /* Dataset detail page */
  function detail() {
    var id = query().get("id");
    var d = DATA.filter(function (x) { return x.id === id; })[0];
    var main = $("detail");
    if (!d) {
      document.title = "Dataset not found | " + SITE.shortName;
      main.innerHTML = '<div class="empty" style="margin-top:32px">Dataset not found. <a href="data.html">Back to all datasets</a></div>';
      return;
    }
    document.title = d.title + " | " + SITE.shortName;

    var rows = [["Category", d.category], ["Format", d.format], ["Location", d.location], ["Period", d.period],
      ["Source", d.provider], ["Size", d.size], ["Last updated", d.updated], ["Licence", d.licence]]
      .filter(function (r) { return r[1]; })
      .map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("");

    var access = d.access === "Open"
      ? "<p>This dataset is open. Email us and we will send you a download link.</p>"
      : "<p>This dataset is shared after approval. Send a request and, if it is approved, we will email you a download link.</p>";
    access += '<p class="small">Download links expire. The expiry time is stated in our email; reply to it if you need a new link.</p>';

    var related = DATA.filter(function (x) { return x.id !== d.id && x.category === d.category; }).slice(0, 3);

    main.innerHTML =
      '<p class="crumbs"><a href="data.html">Datasets</a> / ' + esc(d.title) + "</p>" +
      "<h1>" + esc(d.title) + "</h1>" + badges(d) +
      '<p class="lead">' + esc(d.summary) + "</p>" +
      '<div class="layout"><div>' +
        '<section class="panel"><h2>Description</h2><p>' + esc(d.description || d.summary) + "</p></section>" +
        ((d.fields || []).length ? '<section class="panel"><h2>Fields covered</h2><ul>' +
          d.fields.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></section>" : "") +
        (d.citation ? '<section class="panel"><h2>How to cite</h2><p>' + esc(d.citation) + "</p></section>" : "") +
        '<section class="panel"><h2>Get this dataset</h2>' + access + emailBlock(requestText(d), "Request access by email") +
          '<p class="small">See the <a href="access.html">access conditions</a> and <a href="terms.html">terms of use</a>.</p></section>' +
      "</div><aside>" +
        '<section class="panel"><h2>Details</h2><dl class="meta">' + rows + "</dl></section>" +
        ((d.tags || []).length ? '<section class="panel"><h2>Tags</h2><div class="badges">' +
          d.tags.map(function (t) { return '<span class="badge plain">' + esc(t) + "</span>"; }).join("") + "</div></section>" : "") +
      "</aside></div>" +
      (related.length ? '<section class="section"><h2>More in ' + esc(d.category) + '</h2><ul class="cards">' +
        related.map(card).join("") + "</ul></section>" : "");
  }

  /* Request access page */
  function access() {
    $("conditions").innerHTML = (SITE.accessConditions || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
    $("general-request").innerHTML = emailBlock(requestText(null), "Request access by email");
    $("contribute-request").innerHTML = emailBlock(contributeText(), "Offer a dataset by email");
  }

  /* Resources page */
  function resources() {
    $("resources").innerHTML = RESOURCES.map(function (r) {
      return '<li class="resource"><span class="badge plain">' + esc(r.type) + "</span><div><strong>" +
        (r.link ? '<a href="' + esc(r.link) + '">' + esc(r.title) + "</a>" : esc(r.title)) +
        "</strong><p>" + esc(r.description) + "</p></div></li>";
    }).join("") || '<li class="empty">No resources listed yet.</li>';
  }

  wireCopy();
  if (window.TEG_SPA) {
    /* Single-page artifact build: tools/artifact-router.js drives these. */
    window.TEG = { chrome: chrome, home: home, catalogue: catalogue, detail: detail, access: access, resources: resources };
    return;
  }
  var page = document.body.getAttribute("data-page");
  chrome(page);
  if (page === "home") home();
  if (page === "catalogue") catalogue();
  if (page === "dataset") detail();
  if (page === "access") access();
  if (page === "resources") resources();
})();
