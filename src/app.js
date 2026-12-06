(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-lang";
  var THEME_KEY = "portfolio-theme";
  var SUPPORTED = ["kk", "ru", "en"];

  function getInitialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) { /* localStorage unavailable */ }
    var nav = (navigator.language || "en").toLowerCase();
    if (nav.indexOf("kk") === 0) return "kk";
    if (nav.indexOf("ru") === 0) return "ru";
    return "en";
  }

  function setText(root, key) {
    var parts = key.split(".");
    var node = root;
    for (var i = 0; i < parts.length; i++) {
      if (node == null || typeof node !== "object") return null;
      node = node[parts[i]];
    }
    return typeof node === "string" ? node : null;
  }

  function el(tag, cls) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    return e;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  var state = {
    lang: getInitialLang(),
    filter: "all",
  };

  function T() {
    return translations[state.lang];
  }

  /* ---------- Theme ---------- */

  function isDark() {
    return document.documentElement.classList.contains("dark");
  }

  function applyThemeAria() {
    var btn = document.getElementById("theme-toggle");
    var label = isDark() ? T().theme.toLight : T().theme.toDark;
    btn.setAttribute("aria-label", label);
    btn.setAttribute("data-t-aria", isDark() ? "theme.toLight" : "theme.toDark");
  }

  function toggleTheme() {
    var dark = !isDark();
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    } catch (e) { /* ignore */ }
    applyThemeAria();
  }

  function initTheme() {
    document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
    applyThemeAria();
  }

  /* ---------- i18n ---------- */

  function applyStaticText() {
    var dict = T();
    var nodes = document.querySelectorAll("[data-t]");
    for (var i = 0; i < nodes.length; i++) {
      var value = setText(dict, nodes[i].getAttribute("data-t"));
      if (value != null) nodes[i].textContent = value;
    }
    var phNodes = document.querySelectorAll("[data-t-placeholder]");
    for (var j = 0; j < phNodes.length; j++) {
      var phValue = setText(dict, phNodes[j].getAttribute("data-t-placeholder"));
      if (phValue != null) phNodes[j].setAttribute("placeholder", phValue);
    }
    var ariaNodes = document.querySelectorAll("[data-t-aria]");
    for (var m = 0; m < ariaNodes.length; m++) {
      var ariaKey = ariaNodes[m].getAttribute("data-t-aria");
      var ariaValue = setText(dict, ariaKey);
      if (ariaValue != null) ariaNodes[m].setAttribute("aria-label", ariaValue);
    }
    var navNodes = document.querySelectorAll("[data-nav]");
    for (var k = 0; k < navNodes.length; k++) {
      var navKey = navNodes[k].getAttribute("data-nav");
      if (dict.nav[navKey]) navNodes[k].textContent = dict.nav[navKey];
    }
    document.title = dict.meta.title;
    document.documentElement.setAttribute("lang", dict.meta.htmlLang);
    applyThemeAria();
    renderFilters();
  }

  function renderLangButtons() {
    var btns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute("data-lang") === state.lang;
      btns[i].setAttribute("aria-pressed", active ? "true" : "false");
      btns[i].classList.toggle("lang-btn-active", active);
    }
  }

  /* ---------- Renderers ---------- */

  function tagChip(text) {
    var s = el("span", "tag-chip");
    s.textContent = text;
    return s;
  }

  // Project category mapping: p1 marketplace, p2 CI/CD, p3 homelab, p4 distributed systems
  var PROJECT_CATEGORY = { p1: "backend", p2: "devops", p3: "devops", p4: "backend" };

  function renderFilters() {
    var wrap = document.getElementById("project-filters");
    if (!wrap) return;
    clear(wrap);
    var dict = T().filters;
    ["all", "devops", "backend"].forEach(function (key) {
      var b = el("button", "filter-pill" + (state.filter === key ? " filter-pill-active" : ""));
      b.type = "button";
      b.textContent = dict[key];
      b.setAttribute("data-filter", key);
      b.setAttribute("aria-pressed", state.filter === key ? "true" : "false");
      b.addEventListener("click", function (e) {
        state.filter = e.currentTarget.getAttribute("data-filter");
        renderFilters();
        renderProjects();
      });
      wrap.appendChild(b);
    });
  }

  function renderSubjects() {
    var dict = T().subjects;
    var wrap = document.getElementById("subjects-list");
    clear(wrap);
    [["item1"], ["item2"], ["item3"], ["item4"]].forEach(function (pair) {
      var key = pair[0];
      var card = el("article", "card card-hover");
      var h = el("h3", "font-semibold t-strong");
      h.textContent = dict[key + "Title"];
      var p = el("p", "mt-2 text-sm leading-relaxed t-body");
      p.textContent = dict[key + "Desc"];
      card.appendChild(h);
      card.appendChild(p);
      var tags = el("div", "mt-3 flex flex-wrap gap-1.5");
      dict[key + "Tags"].forEach(function (tag) {
        tags.appendChild(tagChip(tag));
      });
      card.appendChild(tags);
      wrap.appendChild(card);
    });
  }

  function renderActivities() {
    var dict = T().activities;
    var wrap = document.getElementById("activities-list");
    clear(wrap);
    ["item1", "item2", "item3", "item4"].forEach(function (key) {
      var li = el("li", "flex gap-4");
      var dot = el("span", "mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full");
      dot.style.background = "var(--border-strong)";
      var box = el("div");
      var h = el("h3", "font-semibold t-strong");
      h.textContent = dict[key + "Title"];
      var p = el("p", "mt-1 text-sm leading-relaxed t-body");
      p.textContent = dict[key + "Desc"];
      box.appendChild(h);
      box.appendChild(p);
      li.appendChild(dot);
      li.appendChild(box);
      wrap.appendChild(li);
    });
  }

  function renderProjects() {
    var dict = T().projects;
    var wrap = document.getElementById("projects-list");
    clear(wrap);
    ["p1", "p2", "p3", "p4"].forEach(function (key) {
      if (state.filter !== "all" && PROJECT_CATEGORY[key] !== state.filter) return;
      var card = el("article", "card card-hover");
      card.setAttribute("data-category", PROJECT_CATEGORY[key]);
      var h = el("h3", "font-semibold t-strong");
      h.textContent = dict[key + "Title"];
      var p = el("p", "mt-2 text-sm leading-relaxed t-body");
      p.textContent = dict[key + "Desc"];
      card.appendChild(h);
      card.appendChild(p);
      var tags = el("div", "mt-3 flex flex-wrap gap-1.5");
      dict[key + "Tags"].forEach(function (tag) {
        tags.appendChild(tagChip(tag));
      });
      card.appendChild(tags);
      wrap.appendChild(card);
    });
  }

  function renderPlans() {
    var dict = T().plans;
    var wrap = document.getElementById("plans-list");
    clear(wrap);
    ["item1", "item2", "item3"].forEach(function (key, idx) {
      var li = el("li", "flex gap-4");
      var num = el("span", "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold");
      num.style.background = "var(--accent)";
      num.style.color = "var(--accent-contrast)";
      num.textContent = String(idx + 1);
      var box = el("div");
      var h = el("h3", "font-semibold t-strong");
      h.textContent = dict[key + "Title"];
      var p = el("p", "mt-1 text-sm leading-relaxed t-body");
      p.textContent = dict[key + "Desc"];
      box.appendChild(h);
      box.appendChild(p);
      li.appendChild(num);
      li.appendChild(box);
      wrap.appendChild(li);
    });
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    state.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* ignore */ }
    applyStaticText();
    renderLangButtons();
    renderSubjects();
    renderActivities();
    renderProjects();
    renderPlans();
  }

  function initLangButtons() {
    var btns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (e) {
        setLang(e.currentTarget.getAttribute("data-lang"));
      });
    }
  }

  /* ---------- Copy handle ---------- */

  function initCopy() {
    var btn = document.getElementById("copy-handle");
    var badge = document.getElementById("copy-badge");
    var hideTimer = null;

    btn.addEventListener("click", function () {
      function done(ok) {
        badge.hidden = false;
        badge.style.opacity = ok ? "" : "0.7";
        badge.textContent = T().contact.copied;
        clearTimeout(hideTimer);
        hideTimer = setTimeout(function () { badge.hidden = true; }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText("github.com/nindro").then(
          function () { done(true); },
          function () { fallback(); }
        );
      } else {
        fallback();
      }
      function fallback() {
        var input = document.createElement("textarea");
        input.value = "github.com/nindro";
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        document.body.removeChild(input);
        done(ok);
      }
    });
  }

  /* ---------- Scroll spy + reading progress ---------- */

  function initScrollSpy() {
    var links = document.querySelectorAll(".nav-link");
    var byId = {};
    for (var i = 0; i < links.length; i++) {
      byId[links[i].getAttribute("data-nav")] = links[i];
    }
    var sections = ["intro", "education", "subjects", "projects", "contact"]
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    function headerOffset() {
      var header = document.querySelector("header");
      return header ? header.offsetHeight + 70 : 120;
    }

    function update() {
      var pos = window.scrollY + headerOffset();
      var current = sections[0] ? sections[0].id : null;
      for (var s = 0; s < sections.length; s++) {
        if (sections[s].offsetTop <= pos) current = sections[s].id;
      }
      for (var k = 0; k < links.length; k++) {
        links[k].classList.toggle("nav-active",
          links[k].getAttribute("data-nav") === current);
      }
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  function initProgressBar() {
    var bar = document.getElementById("progress");
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = Math.min(100, Math.max(0, pct)) + "%";
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ---------- Contact form ---------- */

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function initForm() {
    var form = document.getElementById("contact-form");
    var success = document.getElementById("cf-success");

    function showFieldError(name, message) {
      var errEl = form.querySelector('[data-error-for="' + name + '"]');
      var input = form.elements[name];
      if (message) {
        errEl.textContent = message;
        errEl.classList.remove("hidden");
        input.setAttribute("aria-invalid", "true");
      } else {
        errEl.textContent = "";
        errEl.classList.add("hidden");
        input.removeAttribute("aria-invalid");
      }
    }

    function validateField(name) {
      var dict = T().contact;
      var value = form.elements[name].value.trim();
      if (name === "name") return value.length >= 2 ? null : dict.errorName;
      if (name === "email") return EMAIL_RE.test(value) ? null : dict.errorEmail;
      if (name === "message") return value.length >= 10 ? null : dict.errorMessage;
      return null;
    }

    ["name", "email", "message"].forEach(function (name) {
      form.elements[name].addEventListener("blur", function () {
        if (form.elements[name].value !== "") {
          showFieldError(name, validateField(name));
        }
      });
    });

    function clearFormFeedback() {
      success.classList.add("hidden");
      ["name", "email", "message"].forEach(function (name) {
        showFieldError(name, null);
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearFormFeedback();
      var valid = true;
      ["name", "email", "message"].forEach(function (name) {
        var msg = validateField(name);
        showFieldError(name, msg);
        if (msg) valid = false;
      });
      if (!valid) return;
      form.reset();
      success.classList.remove("hidden");
    });
  }

  /* ---------- Reveal on scroll ---------- */

  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    var sections = document.querySelectorAll("main > section");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    for (var i = 0; i < sections.length; i++) {
      sections[i].classList.add("reveal");
      observer.observe(sections[i]);
    }
  }

  setLang(state.lang);
  initTheme();
  initLangButtons();
  initCopy();
  initScrollSpy();
  initProgressBar();
  initForm();
  initReveal();
})();
