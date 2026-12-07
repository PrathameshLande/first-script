/* First Script — shared page behavior.
   Small, plain helpers. No framework: each page wires these up itself
   in its own inline script, so the whole site stays easy to read end to end. */

// Fade a set of elements in once, the first time they scroll into view.
// Used for exactly one thing on the whole site: the pull-quote block.
function wireRevealOnce(selector) {
  var els = document.querySelectorAll(selector);
  if (!('IntersectionObserver' in window) || !els.length) {
    els.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { io.observe(el); });
}

// Highlights the matching nav link as each named section scrolls through
// the middle of the viewport.
function wireScrollspy(sectionIds) {
  var navLinks = {};
  document.querySelectorAll('.nav-link[href^="#"]').forEach(function (a) {
    navLinks[a.getAttribute('href').slice(1)] = a;
  });
  if (!('IntersectionObserver' in window)) return;
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var link = navLinks[entry.target.id];
      if (link && entry.isIntersecting) {
        Object.values(navLinks).forEach(function (l) { l.classList.remove('active'); });
        link.classList.add('active');
      }
    });
  }, { threshold: 0, rootMargin: '-45% 0px -50% 0px' });
  sectionIds.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

// A single-open accordion group: clicking a row toggles its panel and
// closes any other open row in the same group. Height animates via the
// CSS grid-template-rows trick (0fr <-> 1fr), no JS measuring needed.
function wireAccordionGroup(groupSelector) {
  var rows = document.querySelectorAll(groupSelector);
  rows.forEach(function (row) {
    var btn = row.querySelector('.row-btn, .row-btn-flat');
    var panel = row.querySelector('.accordion-panel');
    if (!btn || !panel) return;
    btn.addEventListener('click', function () {
      var isOpen = btn.classList.contains('is-open');
      rows.forEach(function (r) {
        var b = r.querySelector('.row-btn, .row-btn-flat');
        var p = r.querySelector('.accordion-panel');
        if (b && p) { b.classList.remove('is-open'); p.classList.remove('is-open'); }
      });
      if (!isOpen) { btn.classList.add('is-open'); panel.classList.add('is-open'); }
    });
  });
}

