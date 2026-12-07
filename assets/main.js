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

// A small custom cursor: a solid dot that tracks the pointer exactly, and
// a ring that eases toward it and grows over anything clickable. Only on
// a real mouse (never touch) and never under reduced motion — in both of
// those cases this does nothing and the browser's own cursor is left alone.
function wireCustomCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.body.classList.add('has-cursor-fx');
  var dot = document.createElement('div');
  dot.className = 'cx-dot';
  var ring = document.createElement('div');
  ring.className = 'cx-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  var mx = 0, my = 0, rx = 0, ry = 0, started = false;

  window.addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    if (!started) { started = true; rx = mx; ry = my; dot.classList.add('is-visible'); ring.classList.add('is-visible'); }
  });
  document.addEventListener('mouseleave', function () {
    dot.classList.remove('is-visible'); ring.classList.remove('is-visible');
  });

  (function tick() {
    rx += (mx - rx) * 0.2;
    ry += (my - ry) * 0.2;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(tick);
  })();

  var targets = 'a, button, .case-block:not(.case-block-soon), .acc-row, .tab-btn, .toggle-btn, .row-btn, .row-btn-flat';
  document.addEventListener('mouseover', function (e) {
    if (e.target.closest(targets)) ring.classList.add('is-active');
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target.closest(targets)) ring.classList.remove('is-active');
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

