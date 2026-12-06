/* Beyond the Salute: small progressive enhancements only.
   The page is fully readable and navigable without this file. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  /* Header: translucent background once the page scrolls */
  var header = document.querySelector("[data-header]");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile menu */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  function setOpen(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    header.classList.toggle("is-open", open);
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 721px)").addEventListener("change", function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  /* PSA: swap the title card for the player once the video file exists */
  var video = document.querySelector("[data-psa-video]");
  var card = document.querySelector("[data-psa-card]");
  var cta = document.querySelector("[data-psa-cta]");
  if (video && card) {
    var showVideo = function () {
      if (video.videoWidth && video.videoHeight) {
        video.style.aspectRatio = video.videoWidth + " / " + video.videoHeight;
      }
      video.hidden = false;
      card.hidden = true;
      if (cta) cta.textContent = "Watch the PSA";
    };
    if (video.readyState >= 1) showVideo();
    else video.addEventListener("loadedmetadata", showVideo, { once: true });
  }

  /* Advocate: copy the campaign link to share */
  var copyBtn = document.querySelector("[data-copy-link]");
  if (copyBtn) {
    var label = copyBtn.querySelector("[data-copy-label]");
    var url = location.origin + location.pathname;
    var setLabel = function (text) {
      label.textContent = text;
      setTimeout(function () { label.textContent = "Copy campaign link"; }, 2500);
    };
    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(
          function () { setLabel("Link copied"); },
          function () { setLabel(url); }
        );
      } else {
        setLabel(url);
      }
    });
  }

  /* Gentle reveal on scroll (CSS skips the effect for reduced motion) */
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
})();
