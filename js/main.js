/* Librería del Museo - JS
   - Menú móvil
   - Carousel accesible con autoplay, botones, teclado y dots
*/

(function () {
  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Close menu on link click (mobile)
    links.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A" && links.classList.contains("is-open")) {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Carousel
  var root = document.querySelector("[data-carousel-root]");
  if (!root) return;

  var track = root.querySelector("[data-carousel-track]");
  var slides = Array.prototype.slice.call(root.querySelectorAll(".carousel-slide"));
  var dotsHost = root.querySelector("[data-carousel-dots]");
  var autoplayToggle = root.querySelector("[data-carousel-autoplay]");

  var index = 0;
  var timer = null;
  var intervalMs = 4500;

  function clampIndex(i) {
    var n = slides.length;
    if (n === 0) return 0;
    return (i % n + n) % n;
  }

  function renderDots() {
    if (!dotsHost) return;
    dotsHost.innerHTML = "";
    slides.forEach(function (_, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "dot";
      b.setAttribute("aria-label", "Ir a la foto " + (i + 1));
      b.addEventListener("click", function () { goTo(i); });
      dotsHost.appendChild(b);
    });
  }

  function updateDots() {
    if (!dotsHost) return;
    var dots = dotsHost.querySelectorAll(".dot");
    dots.forEach(function (d, i) {
      d.setAttribute("aria-current", i === index ? "true" : "false");
    });
  }

  function goTo(i) {
    index = clampIndex(i);
    var x = -index * 100;
    track.style.transform = "translateX(" + x + "%)";
    updateDots();
  }

  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }

  function stopAutoplay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    timer = setInterval(next, intervalMs);
  }

  // Buttons (both in header actions and inside carousel)
  document.querySelectorAll('[data-carousel="next"]').forEach(function (btn) {
    btn.addEventListener("click", function () { next(); });
  });
  document.querySelectorAll('[data-carousel="prev"]').forEach(function (btn) {
    btn.addEventListener("click", function () { prev(); });
  });

  // Keyboard
  document.addEventListener("keydown", function (e) {
    // Avoid hijacking when typing in a form
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  });

  // Autoplay toggle
  if (autoplayToggle) {
    autoplayToggle.addEventListener("change", function () {
      if (autoplayToggle.checked) startAutoplay();
      else stopAutoplay();
    });
  }

  // Pause on hover/focus (better UX)
  root.addEventListener("mouseenter", stopAutoplay);
  root.addEventListener("mouseleave", function () {
    if (autoplayToggle && autoplayToggle.checked) startAutoplay();
  });
  root.addEventListener("focusin", stopAutoplay);
  root.addEventListener("focusout", function () {
    if (autoplayToggle && autoplayToggle.checked) startAutoplay();
  });

  // Basic touch swipe
  var startX = null;
  var threshold = 45;

  root.addEventListener("touchstart", function (e) {
    if (!e.touches || e.touches.length === 0) return;
    startX = e.touches[0].clientX;
  }, { passive: true });

  root.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var endX = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0].clientX : startX;
    var dx = endX - startX;
    if (Math.abs(dx) > threshold) {
      if (dx < 0) next();
      else prev();
    }
    startX = null;
  }, { passive: true });

  // Init
  renderDots();
  goTo(0);
  if (autoplayToggle && autoplayToggle.checked) startAutoplay();
})();
