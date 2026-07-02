/* ============================================================================
   Church of Christ Thika — script.js
   Vanilla JS only. Handles: sticky-nav state, mobile menu, scroll reveals,
   active-section highlighting, contact-form validation, and the footer year.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- 1. Sticky navbar background on scroll ----------------------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (window.scrollY > 30) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Mobile menu (hamburger) ---------------------------------- */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  var backdrop = document.getElementById("navBackdrop");

  function openMenu() {
    links.classList.add("open");
    backdrop.hidden = false;
    requestAnimationFrame(function () { backdrop.classList.add("show"); });
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    links.classList.remove("open");
    backdrop.classList.remove("show");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
    setTimeout(function () { if (!links.classList.contains("open")) backdrop.hidden = true; }, 320);
  }
  toggle.addEventListener("click", function () {
    if (links.classList.contains("open")) closeMenu();
    else openMenu();
  });
  backdrop.addEventListener("click", closeMenu);
  // Close menu after clicking a link (mobile)
  links.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeMenu();
  });
  // Close on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && links.classList.contains("open")) {
      closeMenu();
      toggle.focus();
    }
  });

  /* ---------- 3. Scroll reveal animations (IntersectionObserver) ---------- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 4. Active section highlight in nav -------------------------- */
  var sections = document.querySelectorAll("main section[id]");
  var navAnchors = links.querySelectorAll('a[href^="#"]');
  function setActive() {
    var pos = window.scrollY + 140;
    var current = "";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= pos) current = sec.id;
    });
    navAnchors.forEach(function (a) {
      a.style.color = "";
      if (a.getAttribute("href") === "#" + current && !a.classList.contains("btn")) {
        a.style.color = nav.classList.contains("scrolled")
          ? "var(--clay-deep)" : "#fff";
      }
    });
  }
  window.addEventListener("scroll", setActive, { passive: true });
  setActive();

  /* ---------- 5. Contact form validation (front-end only) ----------------- */
  var form = document.getElementById("contactForm");
  var success = document.getElementById("formSuccess");

  function setError(field, isError) {
    field.classList.toggle("invalid", isError);
  }
  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;

      var name = document.getElementById("name");
      var email = document.getElementById("email");
      var message = document.getElementById("message");

      var nameField = name.closest(".field");
      var emailField = email.closest(".field");
      var messageField = message.closest(".field");

      if (!name.value.trim()) { setError(nameField, true); ok = false; }
      else setError(nameField, false);

      if (!validEmail(email.value)) { setError(emailField, true); ok = false; }
      else setError(emailField, false);

      if (!message.value.trim()) { setError(messageField, true); ok = false; }
      else setError(messageField, false);

      if (!ok) {
        // focus the first invalid field for accessibility
        var firstInvalid = form.querySelector(".field.invalid input, .field.invalid textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Passed validation. NOTE: wiring to a backend / email service is still needed.
      success.classList.add("show");
      success.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      form.reset();
    });

    // Clear an error as soon as the user corrects the field
    ["name", "email", "message"].forEach(function (id) {
      var input = document.getElementById(id);
      input.addEventListener("input", function () {
        setError(input.closest(".field"), false);
      });
    });
  }

  /* ---------- 6. Footer year ---------------------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
