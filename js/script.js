(function () {
  "use strict";

  /* ---------- Scroll reveal (staggered) ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    items.forEach(function (el) {
      var sibs = el.parentElement.querySelectorAll(":scope > .reveal");
      var i = Array.prototype.indexOf.call(sibs, el);
      el.style.setProperty("--stagger", (i * 0.09) + "s");
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Mobile nav ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  function setNav(open) {
    header.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      setNav(!header.classList.contains("nav-open"));
    });
    document.querySelectorAll(".mobile-nav a").forEach(function (a) {
      a.addEventListener("click", function () { setNav(false); });
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var answer = item.querySelector(".faq-a");
    btn.addEventListener("click", function () {
      var wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (o) {
        o.classList.remove("open");
        o.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        o.querySelector(".faq-a").style.maxHeight = null;
      });
      if (!wasOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  /* ---------- Sticky mobile CTA ---------- */
  var sticky = document.getElementById("stickyCta");
  var hero = document.querySelector(".hero");
  var contact = document.getElementById("contact");
  if (sticky && hero && contact) {
    window.addEventListener("scroll", function () {
      var pastHero = window.scrollY > hero.offsetHeight;
      var nearContact = window.scrollY + window.innerHeight * 0.8 > contact.offsetTop;
      sticky.classList.toggle("is-visible", pastHero && !nearContact);
    }, { passive: true });
  }
})();
