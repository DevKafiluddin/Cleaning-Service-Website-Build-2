/* Concept 01 – shared JS: nav, reveal on scroll, form validation, year */
(function () {
  "use strict";

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.textContent = "☰";
      }
    });
  }

  // Reveal on scroll
  var revealables = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealables.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealables.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    revealables.forEach(function (el) { el.classList.add("in"); });
  }

  // Current year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Quote / contact form validation (front-end only demo)
  document.querySelectorAll("form[data-validate]").forEach(function (form) {
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      form.querySelectorAll("[required]").forEach(function (input) {
        var holder = input.closest(".field");
        var err = holder ? holder.querySelector(".error") : null;
        var message = "";
        if (!input.value.trim()) {
          message = "This field is required.";
        } else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
          message = "Enter a valid email address.";
        } else if (input.type === "tel" && input.value.replace(/[^\d]/g, "").length < 7) {
          message = "Enter a valid phone number.";
        }
        if (err) err.textContent = message;
        if (message) valid = false;
      });
      if (!valid) {
        if (status) status.textContent = "";
        return;
      }
      if (status) status.textContent = "Thanks! Your request has been sent — we'll reply within 1 business hour.";
      form.reset();
    });
  });

  // Testimonial slider (used on concept 2 style pages too)
  document.querySelectorAll("[data-slider]").forEach(function (slider) {
    var track = slider.querySelector(".slider-track");
    var slides = slider.querySelectorAll(".slider-slide");
    var dotsWrap = slider.querySelector(".slider-dots");
    var index = 0;
    if (!track || !slides.length) return;

    function go(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(-" + index * 100 + "%)";
      if (dotsWrap) {
        dotsWrap.querySelectorAll("button").forEach(function (b, bi) {
          b.classList.toggle("active", bi === index);
        });
      }
    }
    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Go to review " + (i + 1));
        b.addEventListener("click", function () { go(i); });
        dotsWrap.appendChild(b);
      });
    }
    var prev = slider.querySelector("[data-prev]");
    var next = slider.querySelector("[data-next]");
    if (prev) prev.addEventListener("click", function () { go(index - 1); });
    if (next) next.addEventListener("click", function () { go(index + 1); });
    go(0);
    setInterval(function () { go(index + 1); }, 6500);
  });

  // FAQ accordion
  document.querySelectorAll("[data-accordion] .acc-item").forEach(function (item) {
    var btn = item.querySelector(".acc-trigger");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // Before / after comparison slider
  document.querySelectorAll("[data-compare]").forEach(function (wrap) {
    var range = wrap.querySelector("input[type=range]");
    var after = wrap.querySelector(".compare-after");
    if (!range || !after) return;
    function update() {
      after.style.clipPath = "inset(0 0 0 " + range.value + "%)";
      wrap.style.setProperty("--pos", range.value + "%");
    }
    range.addEventListener("input", update);
    update();
  });
})();
