(function () {
  "use strict";

  var header = document.getElementById("top");
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("navToggle");

  /* --- header state --- */
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* --- mobile menu --- */
  var setMenu = function (open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  };

  if (toggle) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
  }

  if (nav) {
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });

  /* --- theme preview --- */
  var stage = document.getElementById("themeStage");
  var switcher = stage ? stage.querySelector(".switcher") : null;
  var alpha = document.getElementById("themeAlpha");
  var panel = document.getElementById("themePanel");

  var THEMES = {
    transparent: { window: "76 %", panel: "42 %" },
    dark: { window: "94 %", panel: "78 %" }
  };

  if (stage && switcher) {
    switcher.addEventListener("click", function (event) {
      var button = event.target.closest("[data-theme]");
      if (!button) return;

      var id = button.getAttribute("data-theme");
      var theme = THEMES[id];
      if (!theme) return;

      stage.setAttribute("data-theme-preview", id);

      Array.prototype.forEach.call(switcher.querySelectorAll("[data-theme]"), function (el) {
        var active = el === button;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (alpha) alpha.textContent = theme.window;
      if (panel) panel.textContent = theme.panel;
    });
  }

  /* --- lightbox --- */
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCaption = document.getElementById("lbCaption");
  var lbClose = document.getElementById("lbClose");
  var lastFocus = null;

  var openLightbox = function (button) {
    if (!lightbox || !lbImg) return;
    lastFocus = button;
    lbImg.src = button.getAttribute("data-full");
    lbImg.alt = button.querySelector("img") ? button.querySelector("img").alt : "";
    if (lbCaption) lbCaption.textContent = button.getAttribute("data-caption") || "";
    lightbox.hidden = false;
    document.body.classList.add("lb-lock");
    requestAnimationFrame(function () {
      lightbox.classList.add("is-open");
    });
    if (lbClose) lbClose.focus();
  };

  var closeLightbox = function () {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove("is-open");
    document.body.classList.remove("lb-lock");
    window.setTimeout(function () {
      lightbox.hidden = true;
      if (lbImg) lbImg.src = "";
      if (lastFocus) lastFocus.focus();
    }, 220);
  };

  Array.prototype.forEach.call(document.querySelectorAll(".zoom"), function (button) {
    button.addEventListener("click", function () {
      openLightbox(button);
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeLightbox();
  });

  /* --- reveal on scroll --- */
  var items = document.querySelectorAll(
    ".section-head, .addon, .card, .theme-stage, .art-block, .steps, .commands, .faq, .closing-inner, .shot, .side-card"
  );

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    Array.prototype.forEach.call(items, function (el) { el.classList.add("is-in"); });
    return;
  }

  Array.prototype.forEach.call(items, function (el) { el.classList.add("reveal"); });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  Array.prototype.forEach.call(items, function (el) { observer.observe(el); });
})();
