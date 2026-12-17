(function () {
  "use strict";

  // Mobile menu — instant toggle, no transition.
  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.querySelector("[data-mobile-menu]");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Tabbed menu (BBQ / Handi / Traditional) with arrow-key support.
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });

  // FAQ accordion.
  document.querySelectorAll(".faq-item > button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var body = btn.nextElementSibling;
      var open = body.hidden;
      document.querySelectorAll(".faq-item > button").forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        other.querySelector("span").textContent = "+";
        other.nextElementSibling.hidden = true;
      });
      body.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.querySelector("span").textContent = open ? "–" : "+";
    });
  });

  // Highlight current nav section.
  var navLinks = {};
  document.querySelectorAll(".main-nav a[href^='#']").forEach(function (a) {
    navLinks[a.getAttribute("href").slice(1)] = a;
  });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && navLinks[entry.target.id]) {
          Object.values(navLinks).forEach(function (a) { a.classList.remove("active"); });
          navLinks[entry.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["since", "menu", "table", "visit"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });

    // Subtle reveal on scroll.
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".sec-head, .dish, .why-grid article, .visit-card").forEach(function (el) {
      el.classList.add("reveal");
      reveal.observe(el);
    });
  }
})();
