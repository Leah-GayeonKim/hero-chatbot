// Shared motion layer: scroll reveals and a reading progress bar.
(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // reveal on scroll
  var sel = "main h2, main .card, main .goal, main .quote, main table, main figure, main details, main .tl .step, main .ref, main .tools > div, main .key, main .feat > .card, main nav a, main .reveal";
  var els = Array.prototype.slice.call(document.querySelectorAll(sel));
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach(function (e) { e.classList.add("rv", "in"); });
  } else {
    els.forEach(function (e) { e.classList.add("rv"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    // stagger siblings that enter together
    els.forEach(function (e) {
      var sib = e.parentElement ? Array.prototype.indexOf.call(e.parentElement.children, e) : 0;
      e.style.transitionDelay = Math.min(sib, 6) * 60 + "ms";
      io.observe(e);
    });
  }

  // reading progress bar on long pages
  if (!reduce && document.body.scrollHeight > window.innerHeight * 1.6) {
    var bar = document.createElement("div");
    bar.id = "readbar";
    document.body.appendChild(bar);
    var tick = false;
    var upd = function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, scrollY / h) : 0) + ")";
      tick = false;
    };
    addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }
})();
