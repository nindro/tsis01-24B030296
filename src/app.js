(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-lang";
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

  var state = { lang: getInitialLang() };

  function T() {
    return translations[state.lang];
  }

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
    var navNodes = document.querySelectorAll("[data-nav]");
    for (var k = 0; k < navNodes.length; k++) {
      var navKey = navNodes[k].getAttribute("data-nav");
      if (dict.nav[navKey]) navNodes[k].textContent = dict.nav[navKey];
    }
    document.title = dict.meta.title;
    document.documentElement.setAttribute("lang", dict.meta.htmlLang);
  }

  function renderLangButtons() {
    var btns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute("data-lang") === state.lang;
      btns[i].setAttribute("aria-pressed", active ? "true" : "false");
      btns[i].classList.toggle("lang-btn-active", active);
    }
  }

  function tagChip(text) {
    var s = el("span", "tag-chip");
    s.textContent = text;
    return s;
  }

  function renderSubjects() {
    var dict = T().subjects;
    var wrap = document.getElementById("subjects-list");
    clear(wrap);
    [["item1", "Web"], ["item2", "OOP"], ["item3", "NET"], ["item4", "SYS"]].forEach(function (pair) {
      var key = pair[0];
      var card = el("article", "rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md");
      var h = el("h3", "font-semibold text-neutral-950");
      h.textContent = dict[key + "Title"];
      var p = el("p", "mt-2 text-sm leading-relaxed text-neutral-700");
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
      var dot = el("span", "mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-neutral-400");
      var box = el("div");
      var h = el("h3", "font-semibold text-neutral-950");
      h.textContent = dict[key + "Title"];
      var p = el("p", "mt-1 text-sm leading-relaxed text-neutral-700");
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
      var card = el("article", "rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md");
      var h = el("h3", "font-semibold text-neutral-950");
      h.textContent = dict[key + "Title"];
      var p = el("p", "mt-2 text-sm leading-relaxed text-neutral-700");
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
      var num = el("span", "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white");
      num.textContent = String(idx + 1);
      var box = el("div");
      var h = el("h3", "font-semibold text-neutral-950");
      h.textContent = dict[key + "Title"];
      var p = el("p", "mt-1 text-sm leading-relaxed text-neutral-700");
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
  initLangButtons();
  initForm();
  initReveal();
})();
