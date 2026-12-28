(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Theme */
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  var themeButtons = document.querySelectorAll(".theme-toggle [data-mode]");

  function readTheme() {
    try {
      var stored = localStorage.getItem("theme");
      return stored === "light" || stored === "dark" ? stored : "system";
    } catch (e) {
      return "system";
    }
  }

  function applyTheme(theme) {
    var dark = theme === "dark" || (theme === "system" && darkQuery.matches);
    root.setAttribute("data-theme", dark ? "dark" : "light");
    root.setAttribute("data-theme-mode", theme);
    themeButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.mode === theme));
    });
  }

  function syncTheme() {
    applyTheme(readTheme());
  }

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var theme = button.dataset.mode;
      try {
        if (theme === "system") localStorage.removeItem("theme");
        else localStorage.setItem("theme", theme);
      } catch (e) {}
      applyTheme(theme);
    });
  });
  darkQuery.addEventListener("change", syncTheme);
  window.addEventListener("storage", syncTheme);
  syncTheme();

  /* Header and navigation */
  var header = document.querySelector(".header");
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  var toggleIcon = toggle.querySelector("use");
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll("a:not(.nav__cta)"));
  var isHome = Boolean(document.getElementById("hero"));
  var scrollTop = document.querySelector(".scroll-top");
  var menuOpen = false;

  function updateHeader() {
    header.classList.toggle("header--solid", !isHome || menuOpen || window.scrollY > 40);
  }

  function setMenu(open) {
    menuOpen = open;
    nav.classList.toggle("nav--open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggleIcon.setAttribute("href", "/assets/icons.svg#" + (open ? "close" : "menu"));
    updateHeader();
  }

  toggle.addEventListener("click", function () {
    setMenu(!menuOpen);
  });
  header.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });
  window.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuOpen) setMenu(false);
  });

  function updateActiveLink() {
    var marker = window.scrollY + 160;
    var current = navLinks[0];
    navLinks.forEach(function (link) {
      var section = document.getElementById(link.getAttribute("href").slice(1));
      if (section && section.offsetTop <= marker) current = link;
    });
    if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) {
      current = navLinks[navLinks.length - 1];
    }
    navLinks.forEach(function (link) {
      var active = link === current;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function onScroll() {
    updateHeader();
    if (isHome) updateActiveLink();
    var visible = window.scrollY > 400;
    scrollTop.classList.toggle("is-visible", visible);
    scrollTop.tabIndex = visible ? 0 : -1;
  }

  scrollTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Hero typing */
  var typed = document.querySelector(".hero__typed");
  if (typed && !reduceMotion) {
    var text = typed.textContent;
    var length = text.length;
    var deleting = false;
    var tick = function () {
      var done = !deleting && length === text.length;
      var empty = deleting && length === 0;
      var delay = done ? 2400 : empty ? 400 : deleting ? 45 : 110;
      window.setTimeout(function () {
        if (done) deleting = true;
        else if (empty) deleting = false;
        else {
          length += deleting ? -1 : 1;
          typed.textContent = text.slice(0, length);
        }
        tick();
      }, delay);
    };
    tick();
  }

  /* Project filters */
  var filters = document.querySelectorAll("[data-filter]");
  var projects = document.querySelectorAll("[data-filters]");
  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.dataset.filter;
      filters.forEach(function (other) {
        var active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      projects.forEach(function (project) {
        project.hidden = filter !== "All" && project.dataset.filters.split(" ").indexOf(filter) === -1;
      });
    });
  });

  /* Scroll reveal */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" }
    );
    reveals.forEach(function (node) {
      observer.observe(node);
    });
  } else {
    reveals.forEach(function (node) {
      node.classList.add("in");
    });
  }

  /* Contact form */
  var form = document.querySelector("form[data-email]");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var body = "Name: " + data.get("name") + "\nEmail: " + data.get("email") + "\n\n" + data.get("message");
      window.location.href =
        "mailto:" + form.dataset.email +
        "?subject=" + encodeURIComponent(data.get("subject")) +
        "&body=" + encodeURIComponent(body);
    });
  }
})();
